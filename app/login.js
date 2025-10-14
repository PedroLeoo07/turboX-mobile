import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator
} from 'react-native';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!formData.email) {
      newErrors.email = 'Email é obrigatório';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    
    if (!formData.password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    }
    
    if (isSignUp) {
      if (!formData.name) {
        newErrors.name = 'Nome é obrigatório';
      } else if (formData.name.length < 2) {
        newErrors.name = 'Nome deve ter pelo menos 2 caracteres';
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Confirmação de senha é obrigatória';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Senhas não coincidem';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos corretamente!');
      return;
    }

    setIsLoading(true);

    try {
      // Simulação de autenticação
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      Alert.alert(
        'Sucesso!', 
        isSignUp ? 'Registro realizado com sucesso!' : 'Login realizado com sucesso!',
        [
          {
            text: 'OK',
            onPress: () => router.push('/')
          }
        ]
      );
    } catch (error) {
      Alert.alert('Erro', 'Erro interno. Tente novamente mais tarde!');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setFormData({
      email: '',
      password: '',
      name: '',
      confirmPassword: ''
    });
    setErrors({});
  };

  const handleDemoLogin = () => {
    Alert.alert(
      'Login Demo',
      'Bem-vindo ao TurboX!',
      [
        {
          text: 'OK',
          onPress: () => router.push('/')
        }
      ]
    );
  };

  const handleQuickLogin = () => {
    Alert.alert(
      'Login Rápido',
      'Bem-vindo de volta, Leonardo Pedro de Oliveira!',
      [
        {
          text: 'OK',
          onPress: () => router.push('/')
        }
      ]
    );
  };

  const handleFillDemoCredentials = () => {
    setFormData({
      email: 'leonardopedrodeoliveira07@gmail.com',
      password: '74185201',
      name: '',
      confirmPassword: ''
    });
    Alert.alert('Info', 'Credenciais de demo preenchidas! Clique em "Entrar" para fazer login.');
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient
        colors={['#000000', '#1a0000', '#000000']}
        style={styles.gradient}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.loginBox}>
            {/* HEADER */}
            <View style={styles.header}>
              <TouchableOpacity 
                style={styles.logoContainer}
                onPress={() => router.push('/')}
              >
                <Text style={styles.logoText}>TurboX</Text>
              </TouchableOpacity>
              
              <Text style={styles.title}>
                {isSignUp ? 'Criar Conta' : 'Entrar'}
              </Text>
              
              <Text style={styles.subtitle}>
                {isSignUp 
                  ? 'Junte-se à comunidade TurboX e salve suas builds favoritas'
                  : 'Acesse sua conta e continue explorando carros turbo'
                }
              </Text>
            </View>

            {/* FORM */}
            <View style={styles.form}>
              {isSignUp && (
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Nome Completo</Text>
                  <TextInput
                    style={[styles.input, errors.name && styles.inputError]}
                    value={formData.name}
                    onChangeText={(value) => handleInputChange('name', value)}
                    placeholder="Digite seu nome"
                    placeholderTextColor="#888"
                  />
                  {errors.name && (
                    <Text style={styles.errorMessage}>{errors.name}</Text>
                  )}
                </View>
              )}

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={[styles.input, errors.email && styles.inputError]}
                  value={formData.email}
                  onChangeText={(value) => handleInputChange('email', value)}
                  placeholder="Digite seu email"
                  placeholderTextColor="#888"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                {errors.email && (
                  <Text style={styles.errorMessage}>{errors.email}</Text>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Senha</Text>
                <TextInput
                  style={[styles.input, errors.password && styles.inputError]}
                  value={formData.password}
                  onChangeText={(value) => handleInputChange('password', value)}
                  placeholder="Digite sua senha"
                  placeholderTextColor="#888"
                  secureTextEntry
                />
                {errors.password && (
                  <Text style={styles.errorMessage}>{errors.password}</Text>
                )}
              </View>

              {isSignUp && (
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Confirmar Senha</Text>
                  <TextInput
                    style={[styles.input, errors.confirmPassword && styles.inputError]}
                    value={formData.confirmPassword}
                    onChangeText={(value) => handleInputChange('confirmPassword', value)}
                    placeholder="Confirme sua senha"
                    placeholderTextColor="#888"
                    secureTextEntry
                  />
                  {errors.confirmPassword && (
                    <Text style={styles.errorMessage}>{errors.confirmPassword}</Text>
                  )}
                </View>
              )}

              <TouchableOpacity 
                style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
                onPress={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator color="#fff" size="small" />
                    <Text style={styles.submitButtonText}>
                      {isSignUp ? 'Criando conta...' : 'Entrando...'}
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.submitButtonText}>
                    {isSignUp ? 'Criar Conta' : 'Entrar'}
                  </Text>
                )}
              </TouchableOpacity>
            </View>

            {/* CREDENCIAIS DE TESTE */}
            {!isSignUp && (
              <View style={styles.testCredentials}>
                <Text style={styles.credentialsTitle}>📋 Credenciais de Acesso</Text>
                
                <View style={styles.credentialsBox}>
                  <View style={styles.credentialItem}>
                    <Text style={styles.credentialLabel}>Email:</Text>
                    <Text style={styles.credentialValue}>
                      leonardopedrodeoliveira07@gmail.com
                    </Text>
                  </View>
                  
                  <View style={styles.credentialItem}>
                    <Text style={styles.credentialLabel}>Senha:</Text>
                    <Text style={styles.credentialValue}>74185201</Text>
                  </View>
                  
                  <TouchableOpacity 
                    style={styles.fillButton}
                    onPress={handleFillDemoCredentials}
                  >
                    <Text style={styles.fillButtonText}>
                      Preencher Automaticamente
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* DIVIDER */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ou</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* BOTÕES ALTERNATIVOS */}
            <TouchableOpacity 
              style={styles.fillDemoButton}
              onPress={handleFillDemoCredentials}
            >
              <Text style={styles.fillDemoButtonText}>
                Preencher Credenciais Demo
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.leonardoButton}
              onPress={handleQuickLogin}
            >
              <Text style={styles.leonardoButtonText}>
                👤 Entrar como Leonardo
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.demoButton}
              onPress={handleDemoLogin}
            >
              <Text style={styles.demoButtonText}>
                🎮 Entrar como Demo
              </Text>
            </TouchableOpacity>

            {/* FOOTER */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                {isSignUp ? 'Já tem uma conta?' : 'Não tem uma conta?'}
              </Text>
              <TouchableOpacity onPress={toggleMode}>
                <Text style={styles.toggleButton}>
                  {isSignUp ? 'Fazer login' : 'Criar conta'}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.backToHome}
              onPress={() => router.push('/')}
            >
              <Text style={styles.backButton}>← Voltar ao início</Text>
            </TouchableOpacity>
          </View>

          {/* FEATURES */}
          <View style={styles.features}>
            <Text style={styles.featuresTitle}>Por que criar uma conta?</Text>
            
            <View style={styles.featuresList}>
              <View style={styles.feature}>
                <View style={styles.featureIcon} />
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Salvar Builds</Text>
                  <Text style={styles.featureDesc}>
                    Guarde suas configurações favoritas de carros
                  </Text>
                </View>
              </View>

              <View style={styles.feature}>
                <View style={styles.featureIcon} />
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Histórico de Simulações</Text>
                  <Text style={styles.featureDesc}>
                    Acompanhe todas as suas modificações
                  </Text>
                </View>
              </View>

              <View style={styles.feature}>
                <View style={styles.featureIcon} />
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Compartilhar</Text>
                  <Text style={styles.featureDesc}>
                    Divida suas builds com outros entusiastas
                  </Text>
                </View>
              </View>

              <View style={styles.feature}>
                <View style={styles.featureIcon} />
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Carros Favoritos</Text>
                  <Text style={styles.featureDesc}>
                    Marque seus carros preferidos
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 40,
  },
  
  // LOGIN BOX
  loginBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 30,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.3)',
    marginBottom: 40,
  },
  
  // HEADER
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logoContainer: {
    marginBottom: 20,
  },
  logoText: {
    fontSize: 42,
    fontWeight: '900',
    color: '#ff0000',
    textShadowColor: 'rgba(255, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 20,
  },
  
  // FORM
  form: {
    marginBottom: 25,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.3)',
    borderRadius: 12,
    color: '#ffffff',
    fontSize: 16,
    padding: 15,
  },
  inputError: {
    borderColor: '#ff4444',
  },
  errorMessage: {
    color: '#ff4444',
    fontSize: 12,
    marginTop: 5,
  },
  submitButton: {
    backgroundColor: '#ff0000',
    paddingVertical: 18,
    paddingHorizontal: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
    backgroundColor: '#666666',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  
  // TEST CREDENTIALS
  testCredentials: {
    marginVertical: 20,
    padding: 20,
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 0, 0.3)',
    borderRadius: 15,
  },
  credentialsTitle: {
    color: '#ff0000',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  credentialsBox: {
    gap: 12,
  },
  credentialItem: {
    padding: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  credentialLabel: {
    color: '#cccccc',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 5,
  },
  credentialValue: {
    color: '#ffffff',
    fontSize: 13,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  fillButton: {
    backgroundColor: '#ff0000',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 5,
  },
  fillButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  
  // DIVIDER
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 0, 0, 0.3)',
  },
  dividerText: {
    color: '#888888',
    paddingHorizontal: 15,
    fontSize: 14,
  },
  
  // ALTERNATIVE BUTTONS
  fillDemoButton: {
    backgroundColor: 'rgba(0, 150, 255, 0.2)',
    borderWidth: 2,
    borderColor: 'rgba(0, 150, 255, 0.5)',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  fillDemoButtonText: {
    color: '#87ceeb',
    fontSize: 15,
    fontWeight: '600',
  },
  leonardoButton: {
    backgroundColor: '#ff0000',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  leonardoButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  demoButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(255, 0, 0, 0.5)',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  demoButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  // FOOTER
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  footerText: {
    color: '#cccccc',
    fontSize: 14,
    marginRight: 5,
  },
  toggleButton: {
    color: '#ff0000',
    fontSize: 14,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  backToHome: {
    alignItems: 'center',
  },
  backButton: {
    color: '#888888',
    fontSize: 14,
  },
  
  // FEATURES
  features: {
    padding: 20,
  },
  featuresTitle: {
    fontSize: 24,
    color: '#ff0000',
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 25,
    textShadowColor: 'rgba(255, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  featuresList: {
    gap: 20,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 0, 0, 0.2)',
  },
  featureIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#ff0000',
    borderRadius: 10,
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 5,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    color: '#ff0000',
    fontWeight: '700',
    marginBottom: 5,
  },
  featureDesc: {
    fontSize: 13,
    color: '#cccccc',
    lineHeight: 18,
  },
});