import { PrismaClient, Goal, Level, PlanType, SubStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log("🌱 Iniciando seed...");

  // ─────────────────────────────────────────────────────────────────────────
  // 1. EXERCÍCIOS (15 exercícios reais com links do YouTube)
  // ─────────────────────────────────────────────────────────────────────────
  const exercisesData = [
    // PEITO
    {
      name: "Supino Reto com Barra",
      description:
        "Exercício composto para peitoral maior. Deite no banco, segure a barra na largura dos ombros e empurre até a extensão total dos cotovelos.",
      muscle_group: "Peito",
      video_url: "https://www.youtube.com/watch?v=rT7DgCr-3pg",
    },
    {
      name: "Crucifixo com Halteres",
      description:
        "Exercício de isolamento para peitoral. Deite no banco com halteres, abra os braços em arco e retorne à posição inicial.",
      muscle_group: "Peito",
      video_url: "https://www.youtube.com/watch?v=eozdVDA78K0",
    },
    // COSTAS
    {
      name: "Barra Fixa (Pull-up)",
      description:
        "Exercício composto para latíssimo do dorso. Segure a barra com pegada pronada e puxe o corpo até o queixo ultrapassar a barra.",
      muscle_group: "Costas",
      video_url: "https://www.youtube.com/watch?v=eGo4IYlbE5g",
    },
    {
      name: "Remada Curvada com Barra",
      description:
        "Exercício composto para costas. Incline o tronco, segure a barra e puxe em direção ao abdômen mantendo as costas retas.",
      muscle_group: "Costas",
      video_url: "https://www.youtube.com/watch?v=G8l_8chR5BE",
    },
    {
      name: "Pulldown na Polia Alta",
      description:
        "Exercício para latíssimo do dorso. Sente-se na máquina, segure a barra e puxe até a altura do queixo.",
      muscle_group: "Costas",
      video_url: "https://www.youtube.com/watch?v=CAwf7n6Luuc",
    },
    // PERNAS
    {
      name: "Agachamento Livre",
      description:
        "Exercício composto para quadríceps, glúteos e isquiotibiais. Posicione a barra nos trapézios, desça até as coxas ficarem paralelas ao chão.",
      muscle_group: "Pernas",
      video_url: "https://www.youtube.com/watch?v=ultWZbUMPL8",
    },
    {
      name: "Leg Press 45°",
      description:
        "Exercício para quadríceps e glúteos. Sente-se na máquina, posicione os pés na plataforma e empurre até a extensão dos joelhos.",
      muscle_group: "Pernas",
      video_url: "https://www.youtube.com/watch?v=IZxyjW7MPJQ",
    },
    {
      name: "Cadeira Extensora",
      description:
        "Exercício de isolamento para quadríceps. Sente-se na máquina, posicione os tornozelos sob o apoio e estenda os joelhos.",
      muscle_group: "Pernas",
      video_url: "https://www.youtube.com/watch?v=YyvSfVjQeL0",
    },
    // OMBRO
    {
      name: "Desenvolvimento com Halteres",
      description:
        "Exercício composto para deltóide. Sente-se ou fique em pé, segure os halteres na altura dos ombros e empurre acima da cabeça.",
      muscle_group: "Ombro",
      video_url: "https://www.youtube.com/watch?v=qEwKCR5JCog",
    },
    {
      name: "Elevação Lateral com Halteres",
      description:
        "Exercício de isolamento para deltóide médio. Em pé, eleve os halteres lateralmente até a altura dos ombros.",
      muscle_group: "Ombro",
      video_url: "https://www.youtube.com/watch?v=3VcKaXpzqRo",
    },
    // BÍCEPS
    {
      name: "Rosca Direta com Barra",
      description:
        "Exercício de isolamento para bíceps. Em pé, segure a barra com pegada supinada e flexione os cotovelos até a contração máxima.",
      muscle_group: "Bíceps",
      video_url: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
    },
    {
      name: "Rosca Alternada com Halteres",
      description:
        "Exercício de isolamento para bíceps. Em pé, flexione um braço de cada vez com rotação do antebraço.",
      muscle_group: "Bíceps",
      video_url: "https://www.youtube.com/watch?v=sAq_ocpRh_I",
    },
    // TRÍCEPS
    {
      name: "Tríceps Pulley na Polia Alta",
      description:
        "Exercício de isolamento para tríceps. Em pé, segure a corda ou barra da polia alta e estenda os cotovelos para baixo.",
      muscle_group: "Tríceps",
      video_url: "https://www.youtube.com/watch?v=2-LAMcpzODU",
    },
    {
      name: "Tríceps Testa com Barra",
      description:
        "Exercício de isolamento para tríceps. Deite no banco, segure a barra acima do rosto e flexione os cotovelos até a barra tocar a testa.",
      muscle_group: "Tríceps",
      video_url: "https://www.youtube.com/watch?v=d_KZxkY_0cM",
    },
    {
      name: "Mergulho em Paralelas (Dips)",
      description:
        "Exercício composto para tríceps e peitoral inferior. Segure as paralelas, desça até os cotovelos formarem 90° e empurre de volta.",
      muscle_group: "Tríceps",
      video_url: "https://www.youtube.com/watch?v=wjUmnZH528Y",
    },
  ];

  const exercises = await Promise.all(
    exercisesData.map((e) =>
      prisma.exercise.upsert({
        where: { id: e.name }, // usando name como chave temporária não funciona; usaremos create direto
        update: {},
        create: e,
      }).catch(() => prisma.exercise.create({ data: e }))
    )
  );

  console.log(`✅ ${exercises.length} exercícios criados`);

  // ─────────────────────────────────────────────────────────────────────────
  // 2. TEMPLATES GLOBAIS — Hipertrofia Iniciante A/B/C/D
  // ─────────────────────────────────────────────────────────────────────────
  const [
    supino, crucifixo,
    barraFixa, remada, pulldown,
    agachamento, legPress, cadeira,
    desenvolvimento, elevacaoLateral,
    roscaDireta, roscaAlternada,
    tricepsPulley, tricepsTesta, dips,
  ] = exercises;

  const templates = await Promise.all([
    // TREINO A — Peito + Tríceps
    prisma.workoutTemplate.create({
      data: {
        name: "Hipertrofia Iniciante A — Peito & Tríceps",
        description:
          "Treino focado em peitoral e tríceps para iniciantes. Volume moderado com ênfase em exercícios compostos.",
        level: Level.BEGINNER,
        goal: Goal.HYPERTROPHY,
        ai_generated: false,
        exercises: {
          create: [
            { exercise_id: supino.id, order: 1, sets: 4, reps: "8-12", rest_seconds: 90 },
            { exercise_id: crucifixo.id, order: 2, sets: 3, reps: "12-15", rest_seconds: 60 },
            { exercise_id: tricepsPulley.id, order: 3, sets: 3, reps: "10-12", rest_seconds: 60 },
            { exercise_id: tricepsTesta.id, order: 4, sets: 3, reps: "10-12", rest_seconds: 60 },
            { exercise_id: dips.id, order: 5, sets: 3, reps: "8-10", rest_seconds: 90 },
          ],
        },
      },
    }),
    // TREINO B — Costas + Bíceps
    prisma.workoutTemplate.create({
      data: {
        name: "Hipertrofia Iniciante B — Costas & Bíceps",
        description:
          "Treino focado em costas e bíceps para iniciantes. Ênfase em puxadas e remadas para desenvolver o dorso.",
        level: Level.BEGINNER,
        goal: Goal.HYPERTROPHY,
        ai_generated: false,
        exercises: {
          create: [
            { exercise_id: barraFixa.id, order: 1, sets: 4, reps: "6-10", rest_seconds: 120 },
            { exercise_id: remada.id, order: 2, sets: 4, reps: "8-12", rest_seconds: 90 },
            { exercise_id: pulldown.id, order: 3, sets: 3, reps: "10-12", rest_seconds: 60 },
            { exercise_id: roscaDireta.id, order: 4, sets: 3, reps: "10-12", rest_seconds: 60 },
            { exercise_id: roscaAlternada.id, order: 5, sets: 3, reps: "10-12", rest_seconds: 60 },
          ],
        },
      },
    }),
    // TREINO C — Pernas
    prisma.workoutTemplate.create({
      data: {
        name: "Hipertrofia Iniciante C — Pernas",
        description:
          "Treino focado em membros inferiores para iniciantes. Quadríceps, glúteos e isquiotibiais com exercícios compostos e de isolamento.",
        level: Level.BEGINNER,
        goal: Goal.HYPERTROPHY,
        ai_generated: false,
        exercises: {
          create: [
            { exercise_id: agachamento.id, order: 1, sets: 4, reps: "8-12", rest_seconds: 120 },
            { exercise_id: legPress.id, order: 2, sets: 4, reps: "10-15", rest_seconds: 90 },
            { exercise_id: cadeira.id, order: 3, sets: 3, reps: "12-15", rest_seconds: 60 },
          ],
        },
      },
    }),
    // TREINO D — Ombros + Braços
    prisma.workoutTemplate.create({
      data: {
        name: "Hipertrofia Iniciante D — Ombros & Braços",
        description:
          "Treino focado em deltóides, bíceps e tríceps para iniciantes. Combinação de exercícios compostos e de isolamento.",
        level: Level.BEGINNER,
        goal: Goal.HYPERTROPHY,
        ai_generated: false,
        exercises: {
          create: [
            { exercise_id: desenvolvimento.id, order: 1, sets: 4, reps: "8-12", rest_seconds: 90 },
            { exercise_id: elevacaoLateral.id, order: 2, sets: 3, reps: "12-15", rest_seconds: 60 },
            { exercise_id: roscaDireta.id, order: 3, sets: 3, reps: "10-12", rest_seconds: 60 },
            { exercise_id: tricepsPulley.id, order: 4, sets: 3, reps: "10-12", rest_seconds: 60 },
          ],
        },
      },
    }),
  ]);

  console.log(`✅ ${templates.length} templates criados`);

  // ─────────────────────────────────────────────────────────────────────────
  // 3. USUÁRIOS
  // ─────────────────────────────────────────────────────────────────────────
  const passwordHash = await bcrypt.hash("Senha@123", 10);

  const userFree = await prisma.user.create({
    data: {
      name: "João Silva",
      email: "joao.free@workoutapp.com",
      password: passwordHash,
      plan_type: PlanType.FREE,
      sub_status: SubStatus.INACTIVE,
    },
  });

  const userPro = await prisma.user.create({
    data: {
      name: "Maria Souza",
      email: "maria.pro@workoutapp.com",
      password: passwordHash,
      plan_type: PlanType.PRO,
      sub_status: SubStatus.ACTIVE,
      sub_expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      stripe_customer_id: "cus_mock_maria_pro_001",
    },
  });

  console.log(`✅ Usuários criados: ${userFree.name} (FREE) e ${userPro.name} (PRO)`);

  // ─────────────────────────────────────────────────────────────────────────
  // 4. AI PROFILE para usuário Pro
  // ─────────────────────────────────────────────────────────────────────────
  await prisma.aIProfile.create({
    data: {
      user_id: userPro.id,
      goal: Goal.HYPERTROPHY,
      level: Level.BEGINNER,
      days_per_week: 4,
      session_minutes: 60,
      available_equipment: ["barbell", "dumbbell", "cable_machine", "pull_up_bar"],
      injuries: null,
    },
  });

  // ─────────────────────────────────────────────────────────────────────────
  // 5. HISTÓRICO DE 30 DIAS — WorkoutLog + ExerciseLog
  // ─────────────────────────────────────────────────────────────────────────
  const templateCycle = [templates[0], templates[1], templates[2], templates[3]];

  // Exercícios por template (para gerar ExerciseLogs coerentes)
  const templateExercises: Record<string, Array<{ id: string }>> = {
    [templates[0].id]: [supino, crucifixo, tricepsPulley, tricepsTesta, dips],
    [templates[1].id]: [barraFixa, remada, pulldown, roscaDireta, roscaAlternada],
    [templates[2].id]: [agachamento, legPress, cadeira],
    [templates[3].id]: [desenvolvimento, elevacaoLateral, roscaDireta, tricepsPulley],
  };

  const users = [userFree, userPro];

  for (const user of users) {
    let templateIndex = 0;
    let logsCreated = 0;

    for (let daysAgo = 30; daysAgo >= 1; daysAgo--) {
      // Treinar 4x por semana (pular sábado e domingo alternados para simular descanso)
      const date = new Date();
      date.setDate(date.getDate() - daysAgo);
      const dayOfWeek = date.getDay(); // 0=Dom, 6=Sáb

      if (dayOfWeek === 0 || dayOfWeek === 6) continue; // descanso no fim de semana

      const template = templateCycle[templateIndex % 4];
      templateIndex++;

      // Variação realista de carga e desempenho ao longo do tempo
      const progressFactor = 1 + (30 - daysAgo) * 0.005; // melhora gradual de 0.5% por dia
      const tiredLevel = Math.floor(Math.random() * 3) + 6; // PSE entre 6-8
      const duration = Math.floor(Math.random() * 20) + 50; // 50-70 minutos

      const workoutLog = await prisma.workoutLog.create({
        data: {
          user_id: user.id,
          template_id: template.id,
          tired_level: tiredLevel,
          notes:
            daysAgo % 7 === 0
              ? "Semana ótima, senti evolução na carga."
              : null,
          duration_minutes: duration,
          executed_at: date,
        },
      });

      // ExerciseLogs para cada exercício do template
      const exList = templateExercises[template.id] ?? [];
      await Promise.all(
        exList.map((ex) =>
          prisma.exerciseLog.create({
            data: {
              log_id: workoutLog.id,
              exercise_id: ex.id,
              sets_done: 3,
              reps_done: Math.floor(Math.random() * 4) + 8, // 8-12 reps
              load_kg: parseFloat(
                (
                  (ex.id === agachamento.id ? 60 : ex.id === legPress.id ? 80 : 20) *
                  progressFactor
                ).toFixed(1)
              ),
            },
          })
        )
      );

      logsCreated++;
    }

    console.log(`✅ ${logsCreated} WorkoutLogs criados para ${user.name}`);
  }

  // ─────────────────────────────────────────────────────────────────────────
  // 6. ANTROPOMETRIA — medições semanais nos últimos 30 dias
  // ─────────────────────────────────────────────────────────────────────────
  for (const user of users) {
    const baseWeight = user.id === userFree.id ? 80.0 : 65.0;
    for (let week = 4; week >= 0; week--) {
      const date = new Date();
      date.setDate(date.getDate() - week * 7);
      await prisma.anthropometry.create({
        data: {
          user_id: user.id,
          weight: parseFloat((baseWeight - week * 0.3).toFixed(1)),
          height: user.id === userFree.id ? 1.78 : 1.65,
          hip: user.id === userFree.id ? 98.0 : 92.0,
          abdomen: user.id === userFree.id ? 88.0 - week * 0.5 : 72.0 - week * 0.3,
          shoulder: user.id === userFree.id ? 115.0 : 98.0,
          left_arm: user.id === userFree.id ? 36.0 + week * 0.1 : 28.0 + week * 0.1,
          right_arm: user.id === userFree.id ? 36.5 + week * 0.1 : 28.5 + week * 0.1,
          left_thigh: user.id === userFree.id ? 58.0 : 52.0,
          right_thigh: user.id === userFree.id ? 58.5 : 52.5,
          recorded_at: date,
        },
      });
    }
  }

  console.log("✅ Medidas antropométricas criadas");

  // ─────────────────────────────────────────────────────────────────────────
  // 7. HIDRATAÇÃO — registros diários nos últimos 30 dias
  // ─────────────────────────────────────────────────────────────────────────
  for (const user of users) {
    const seenDates = new Set<string>();
    for (let daysAgo = 30; daysAgo >= 1; daysAgo--) {
      const date = new Date();
      date.setDate(date.getDate() - daysAgo);
      // Normalizar para meia-noite para garantir unicidade por dia
      date.setHours(0, 0, 0, 0);
      const dateKey = date.toISOString();
      if (seenDates.has(dateKey)) continue;
      seenDates.add(dateKey);

      const consumed = Math.floor(Math.random() * 800) + 1800; // 1800-2600 ml
      await prisma.hydrationTracker.create({
        data: {
          user_id: user.id,
          estimated_volume: 2500,
          consumed_volume: consumed,
          recorded_at: date,
        },
      });
    }
  }

  console.log("✅ Registros de hidratação criados");
  console.log("\n🎉 Seed concluído com sucesso!");
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
