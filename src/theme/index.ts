// Design System do Workout App — Paleta de Cores e Tipografia
// Baseado no Design System Stitch (Mockups Aprovados)

export const COLORS = {
  primary: '#F5A623',         // Amarelo principal (Corrigido)
  bg_primary: '#111111',      // Fundo de todas as telas (Dark Pure)
  bg_card: '#1E1E1E',         // Cards e inputs (Surface)
  bg_elevated: '#2A2A2A',     // Modais e dropdowns (Elevated)
  yellow: '#F5A623',          // Botões primários e destaques
  text_header: '#FFFFFF',     // Títulos
  text_body: '#9CA3AF',       // Texto de corpo
  text_muted: '#6B7280',      // Texto desativado/secundário
  border: '#2A2A2A',          // Cor de borda (Border Color)
  success: '#10B981',
  danger: '#EF4444',
};

export const TYPOGRAPHY = {
  h1: {
    fontSize: '28px',
    fontWeight: '800',
    color: COLORS.text_header,
    fontFamily: 'Inter, sans-serif',
    letterSpacing: '-0.02em',
  },
  h2: {
    fontSize: '22px',
    fontWeight: '700',
    color: COLORS.text_header,
    fontFamily: 'Inter, sans-serif',
    letterSpacing: '-0.01em',
  },
  h3: {
    fontSize: '18px',
    fontWeight: '600',
    color: COLORS.text_header,
    fontFamily: 'Inter, sans-serif',
  },
  body: {
    fontSize: '14px',
    fontWeight: '400',
    color: COLORS.text_body,
    fontFamily: 'Inter, sans-serif',
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    color: COLORS.text_muted,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontFamily: 'Inter, sans-serif',
  },
};

export const COMPONENTS = {
  buttonPrimary: {
    backgroundColor: COLORS.primary,
    borderRadius: '8px',
    paddingVertical: '16px',
    paddingHorizontal: '24px',
    minHeight: '56px',
    textStyle: {
      color: COLORS.bg_primary,
      fontWeight: '800',
      fontSize: '15px',
      textTransform: 'uppercase',
      fontFamily: 'Inter, sans-serif',
    },
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: '1px',
    borderColor: COLORS.primary,
    borderRadius: '8px',
    paddingVertical: '16px',
    paddingHorizontal: '24px',
    minHeight: '56px',
    textStyle: {
      color: COLORS.primary,
      fontWeight: '800',
      fontSize: '15px',
      textTransform: 'uppercase',
      fontFamily: 'Inter, sans-serif',
    },
  },
  card: {
    backgroundColor: COLORS.bg_card,
    borderRadius: '16px',
    overflow: 'hidden',
    border: `1px solid ${COLORS.border}`,
    shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  },
  input: {
    backgroundColor: COLORS.bg_primary,
    borderRadius: '8px',
    borderWidth: '1px',
    borderColor: COLORS.border,
    paddingVertical: '14px',
    paddingHorizontal: '16px',
    color: COLORS.text_header,
    placeholderColor: COLORS.text_muted,
    focusStyle: {
      borderColor: COLORS.primary,
      ringWidth: '1px',
      ringColor: COLORS.primary,
    },
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '20px',
    backgroundColor: COLORS.primary,
    textStyle: {
      color: COLORS.bg_primary,
      fontWeight: '800',
      fontSize: '14px',
    },
  },
  tabDay: {
    active: {
      backgroundColor: COLORS.primary,
      borderRadius: '9999px',
      paddingHorizontal: '20px',
      paddingVertical: '8px',
      textStyle: {
        color: COLORS.bg_primary,
        fontWeight: '800',
        fontSize: '14px',
      },
    },
    inactive: {
      backgroundColor: COLORS.bg_elevated,
      borderRadius: '9999px',
      paddingHorizontal: '20px',
      paddingVertical: '8px',
      borderWidth: '1px',
      borderColor: COLORS.border,
      textStyle: {
        color: COLORS.text_body,
        fontWeight: '500',
        fontSize: '14px',
      },
    },
  },
};

export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
};
