import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import Stripe from 'stripe';

const prisma = new PrismaClient();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_default', {
  apiVersion: '2024-12-18.acacia' as any,
});

export const getPlans = async (req: Request, res: Response) => {
  const plans = [
    {
      price_id: 'price_123_free',
      name: 'Free',
      price: 0,
      interval: 'month',
    },
    {
      price_id: 'price_123_pro',
      name: 'Pro',
      price: 29.9,
      interval: 'month',
    },
  ];

  return res.status(200).json(plans);
};

export const createCheckoutSession = async (req: Request, res: Response) => {
  try {
    const { price_id } = req.body;
    const user = req.user;

    if (!user) {
      return res.status(401).json({ error: 'Usuário não autenticado.', code: 'UNAUTHORIZED', status: 401 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: price_id,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
      customer_email: user.email,
      metadata: {
        userId: user.id,
      },
    });

    return res.status(200).json({ checkout_url: session.url });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao criar sessão de checkout.', code: 'STRIPE_ERROR', status: 500 });
  }
};

export const createPortalSession = async (req: Request, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ error: 'Usuário não autenticado.', code: 'UNAUTHORIZED', status: 401 });
    }

    const dbUser = await prisma.user.findUnique({ where: { id: user.id } });

    if (!dbUser?.stripe_customer_id) {
      return res.status(400).json({ error: 'Usuário não possui uma assinatura ativa.', code: 'NO_STRIPE_CUSTOMER', status: 400 });
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: dbUser.stripe_customer_id,
      return_url: `${process.env.FRONTEND_URL}/profile`,
    });

    return res.status(200).json({ portal_url: session.url });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao criar sessão do portal.', code: 'STRIPE_ERROR', status: 500 });
  }
};

export const handleWebhook = async (req: Request, res: Response) => {
  const sig = req.headers['stripe-signature'] as string;
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || 'whsec_default'
    );
  } catch (err: any) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const customerId = session.customer as string;

        if (userId) {
          await prisma.user.update({
            where: { id: userId },
            data: {
              plan_type: 'PRO',
              sub_status: 'ACTIVE',
              stripe_customer_id: customerId,
              sub_expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias
            },
          });
        }
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;

        await prisma.user.updateMany({
          where: { stripe_customer_id: customerId },
          data: {
            sub_status: 'ACTIVE',
            sub_expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          },
        });
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        await prisma.user.updateMany({
          where: { stripe_customer_id: customerId },
          data: {
            plan_type: 'FREE',
            sub_status: 'CANCELLED',
          },
        });
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;

        await prisma.user.updateMany({
          where: { stripe_customer_id: customerId },
          data: {
            sub_status: 'PAST_DUE',
          },
        });
        break;
      }
    }

    return res.status(200).json({ received: true });
  } catch (error: any) {
    console.error('Erro ao processar webhook:', error);
    return res.status(500).json({ error: 'Erro interno ao processar webhook.', code: 'WEBHOOK_ERROR', status: 500 });
  }
};
