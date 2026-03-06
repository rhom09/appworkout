import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import api from '../../services/api';
import { COLORS } from '../../theme';

export default function Register({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ── Validações em tempo real (lógica original preservada) ───────────────────
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [confirmPasswordError, setConfirmPasswordError] = useState(false);

  useEffect(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailError(email.length > 0 && !emailRegex.test(email));
  }, [email]);

  useEffect(() => {
    setPasswordError(password.length > 0 && password.length < 8);
  }, [password]);

  useEffect(() => {
    setConfirmPasswordError(
      confirmPassword.length > 0 && confirmPassword !== password
    );
  }, [confirmPassword, password]);

  // Indicador de força da senha
  function getPasswordStrength(): { segments: string[]; label: string } {
    if (password.length === 0) return { segments: ['#2A2A2A', '#2A2A2A', '#2A2A2A', '#2A2A2A'], label: '' };
    if (password.length < 6) return { segments: ['#EF4444', '#2A2A2A', '#2A2A2A', '#2A2A2A'], label: 'Senha fraca' };
    if (password.length < 8) return { segments: ['#EF4444', '#F5A623', '#2A2A2A', '#2A2A2A'], label: 'Senha razoável' };
    if (password.length < 12) return { segments: ['#EF4444', '#F5A623', '#10B981', '#2A2A2A'], label: 'Senha forte' };
    return { segments: ['#EF4444', '#F5A623', '#10B981', '#10B981'], label: 'Senha muito forte' };
  }

  const { segments: strengthSegments, label: strengthLabel } = getPasswordStrength();

  async function handleRegister() {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }
    if (emailError || passwordError || confirmPasswordError) {
      Alert.alert('Erro', 'Por favor, corrija os campos inválidos.');
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post('/auth/signup', { name, email, password });
      Alert.alert(
        'Sucesso',
        'Conta criada com sucesso! Faça login para continuar.',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
      );
    } catch (error: any) {
      const message =
        error.response?.data?.error || 'Erro ao criar conta. Tente novamente.';
      Alert.alert('Erro no Cadastro', message);
    } finally {
      setIsSubmitting(false);
    }
  }
  // ────────────────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {/* ── Header com seta de voltar ── */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Criar conta</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.form}>

            {/* Nome completo */}
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>👤</Text>
              <TextInput
                style={styles.input}
                placeholder="Nome completo"
                placeholderTextColor="#6B7280"
                value={name}
                onChangeText={setName}
              />
            </View>

            {/* Email */}
            <View
              style={[
                styles.inputWrapper,
                emailError && styles.inputWrapperError,
              ]}
            >
              <Text style={styles.inputIcon}>✉</Text>
              <TextInput
                style={styles.input}
                placeholder="E-mail"
                placeholderTextColor="#6B7280"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>
            {emailError && (
              <Text style={styles.errorText}>Formato de e-mail inválido.</Text>
            )}

            {/* Senha */}
            <View
              style={[
                styles.inputWrapper,
                passwordError && styles.inputWrapperError,
              ]}
            >
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={[styles.input, { paddingRight: 48 }]}
                placeholder="Senha"
                placeholderTextColor="#6B7280"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <Text style={styles.eyeIcon}>{showPassword ? '🙈' : '👁'}</Text>
              </TouchableOpacity>
            </View>

            {/* Indicador de força da senha */}
            {password.length > 0 && (
              <View style={styles.strengthContainer}>
                <View style={styles.strengthBar}>
                  {strengthSegments.map((color, i) => (
                    <View
                      key={i}
                      style={[styles.strengthSegment, { backgroundColor: color }]}
                    />
                  ))}
                </View>
                {strengthLabel ? (
                  <Text style={styles.strengthLabel}>{strengthLabel}</Text>
                ) : null}
              </View>
            )}

            {/* Confirmar senha */}
            <View
              style={[
                styles.inputWrapper,
                confirmPasswordError && styles.inputWrapperError,
              ]}
            >
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                placeholder="Confirmar senha"
                placeholderTextColor="#6B7280"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </View>
            {confirmPasswordError && (
              <Text style={styles.errorText}>As senhas não coincidem.</Text>
            )}

            {/* Termos */}
            <View style={styles.termsRow}>
              <View style={styles.checkbox} />
              <Text style={styles.termsText}>
                Li e aceito os{' '}
                <Text style={styles.termsLink}>Termos de Uso</Text>
                {' '}e{' '}
                <Text style={styles.termsLink}>Política de Privacidade</Text>
              </Text>
            </View>

            {/* Botão CRIAR CONTA */}
            <TouchableOpacity
              style={[styles.button, isSubmitting && styles.buttonDisabled]}
              onPress={handleRegister}
              disabled={isSubmitting}
              activeOpacity={0.85}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#111111" />
              ) : (
                <Text style={styles.buttonText}>CRIAR CONTA</Text>
              )}
            </TouchableOpacity>

            {/* Link para login */}
            <View style={styles.loginRow}>
              <Text style={styles.loginMuted}>Já tem uma conta? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>Fazer login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111111',
  },

  // ── Header ──────────────────────────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 24,
    paddingVertical: 24,
    backgroundColor: '#111111',
  },
  backButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 22,
    color: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 28,
  },

  // ── Scroll / Form ────────────────────────────────────────────────────────────
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  form: {
    gap: 16,
  },

  // ── Inputs ──────────────────────────────────────────────────────────────────
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: 10,
    height: 52,
    paddingHorizontal: 16,
  },
  inputWrapperError: {
    borderWidth: 1,
    borderColor: '#F5A623',
  },
  inputIcon: {
    fontSize: 16,
    marginRight: 12,
    color: '#6B7280',
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    height: 52,
  },
  eyeButton: {
    padding: 4,
  },
  eyeIcon: {
    fontSize: 16,
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: -8,
    paddingLeft: 4,
    fontWeight: '500',
  },

  // ── Força da senha ───────────────────────────────────────────────────────────
  strengthContainer: {
    gap: 4,
    marginTop: -8,
  },
  strengthBar: {
    flexDirection: 'row',
    gap: 4,
    height: 6,
  },
  strengthSegment: {
    flex: 1,
    borderRadius: 3,
  },
  strengthLabel: {
    fontSize: 12,
    color: '#6B7280',
  },

  // ── Termos ──────────────────────────────────────────────────────────────────
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    backgroundColor: '#1E1E1E',
    marginTop: 2,
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 20,
  },
  termsLink: {
    color: '#F5A623',
  },

  // ── Botão Primário ──────────────────────────────────────────────────────────
  button: {
    width: '100%',
    height: 56,
    backgroundColor: '#F5A623',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: '#F5A623',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 6,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#111111',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // ── Link para login ──────────────────────────────────────────────────────────
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  loginMuted: {
    fontSize: 14,
    color: '#6B7280',
  },
  loginLink: {
    fontSize: 14,
    color: '#F5A623',
    fontWeight: '600',
  },
});
