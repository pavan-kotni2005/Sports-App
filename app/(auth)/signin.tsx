import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView,
  ScrollView, Animated, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const router = useRouter();


interface SignInData {
  email: string;
  password: string;
}

interface InputFieldProps {
  placeholder: string; value: string; onChangeText: (text: string) => void;
  secureTextEntry?: boolean; keyboardType?: 'default' | 'email-address';
  icon?: string; animationDelay?: number;
}

const FloatingShape: React.FC<{ delay: number; size: number; top: string; left: string }> = ({ delay, size, top, left }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    const animate = () => {
      Animated.loop(Animated.sequence([
        Animated.timing(animatedValue, { toValue: 1, duration: 3000, useNativeDriver: true }),
        Animated.timing(animatedValue, { toValue: 0, duration: 3000, useNativeDriver: true }),
      ])).start();
    };
    setTimeout(animate, delay);
  }, []);

  return (
    <Animated.View style={[
      styles.floatingShape,
      {
        width: size,
        height: size,
        top: top as any,
        left: left as any,
        transform: [
          { translateY: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, -20] }) },
          { rotate: animatedValue.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] }) }
        ]
      }
    ]} />
  );
};

const InputField: React.FC<InputFieldProps> = ({ placeholder, value, onChangeText, secureTextEntry = false, keyboardType = 'default', icon, animationDelay = 0 }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const scaleValue = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(animatedValue, { toValue: 1, duration: 600, delay: animationDelay, useNativeDriver: true }).start();
  }, []);

  const handleFocus = () => Animated.spring(scaleValue, { toValue: 1.02, useNativeDriver: true }).start();
  const handleBlur = () => Animated.spring(scaleValue, { toValue: 1, useNativeDriver: true }).start();

  return (
    <Animated.View style={[styles.inputContainer, {
      transform: [
        { translateX: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [-50, 0] }) },
        { scale: scaleValue }
      ],
      opacity: animatedValue
    }]}>
      <TextInput
        style={styles.input}
        placeholder={placeholder} placeholderTextColor="#9CA3AF" value={value}
        onChangeText={onChangeText} secureTextEntry={secureTextEntry} keyboardType={keyboardType}
        onFocus={handleFocus} onBlur={handleBlur}
      />
      {icon && <Text style={styles.inputIcon}>{icon}</Text>}
    </Animated.View>
  );
};

const SignInScreen: React.FC = () => {
  const [signInData, setSignInData] = useState<SignInData>({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const titleAnimation = useRef(new Animated.Value(0)).current;
  const buttonAnimation = useRef(new Animated.Value(1)).current;
  const socialButtonsAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(titleAnimation, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(socialButtonsAnimation, { toValue: 1, duration: 600, useNativeDriver: true })
    ]).start();
  }, []);

  const updateSignInData = (key: keyof SignInData, value: string) => setSignInData(prev => ({ ...prev, [key]: value }));

  const handleSignIn = async () => {
    if (!signInData.email || !signInData.password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setIsLoading(true);
    Animated.sequence([
      Animated.timing(buttonAnimation, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(buttonAnimation, { toValue: 1, duration: 100, useNativeDriver: true })
    ]).start();
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success', 'Welcome back to SportConnect!');
    }, 2000);
  };

  const handleSocialLogin = (platform: string) => {
    Alert.alert('Social Login', `${platform} login coming soon!`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.gradient}>
        <FloatingShape delay={0} size={80} top="15%" left="10%" />
        <FloatingShape delay={2000} size={120} top="60%" left="75%" />
        <FloatingShape delay={4000} size={60} top="80%" left="20%" />

        <KeyboardAvoidingView style={styles.keyboardAvoid} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <View style={styles.formContainer}>
              
              {/* Header */}
              <Animated.View style={[styles.header, {
                transform: [{ scale: titleAnimation.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }],
                opacity: titleAnimation
              }]}>
                <Text style={styles.logo}>Welcome Back</Text>
                <Text style={styles.subtitle}>Sign in to SportConnect</Text>
              </Animated.View>

              {/* Social Login Buttons */}
              <Animated.View style={[styles.socialContainer, { opacity: socialButtonsAnimation, transform: [{ translateY: socialButtonsAnimation.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
                <TouchableOpacity style={styles.socialButton} onPress={() => handleSocialLogin('Google')}>
                  <Text style={styles.socialIcon}>🔍</Text>
                  <Text style={styles.socialText}>Continue with Google</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton} onPress={() => handleSocialLogin('Apple')}>
                  <Text style={styles.socialIcon}>🍎</Text>
                  <Text style={styles.socialText}>Continue with Apple</Text>
                </TouchableOpacity>
              </Animated.View>

              {/* Divider */}
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Form Fields */}
              <InputField
                placeholder="Email"
                value={signInData.email}
                onChangeText={(text) => updateSignInData('email', text)}
                keyboardType="email-address"
                icon="📧"
                animationDelay={200}
              />

              <InputField
                placeholder="Password"
                value={signInData.password}
                onChangeText={(text) => updateSignInData('password', text)}
                secureTextEntry
                icon="🔒"
                animationDelay={300}
              />

              {/* Remember Me & Forgot Password */}
              <View style={styles.optionsContainer}>
                <TouchableOpacity style={styles.rememberMeContainer} onPress={() => setRememberMe(!rememberMe)}>
                  <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                    {rememberMe && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                  <Text style={styles.rememberMeText}>Remember me</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => Alert.alert('Forgot Password', 'Reset link will be sent to your email')}>
                  <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </TouchableOpacity>
              </View>

              {/* Sign In Button */}
              <Animated.View style={[styles.buttonContainer, { transform: [{ scale: buttonAnimation }] }]}>
                <TouchableOpacity style={styles.signInButton} onPress={handleSignIn} disabled={isLoading}>
                  <LinearGradient colors={['#667eea', '#764ba2']} style={styles.buttonGradient}>
                    <Text style={styles.buttonText}>{isLoading ? 'Signing In...' : 'Sign In'}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>

              {/* Sign Up Link */}
              <View style={styles.signUpContainer}>
                <Text style={styles.signUpText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
                  <Text style={styles.signUpLink}>Sign Up</Text>
                </TouchableOpacity>
              </View>

              {/* Quick Login Demo */}
              <View style={styles.demoContainer}>
                <Text style={styles.demoTitle}>Quick Demo Login:</Text>
                <TouchableOpacity style={styles.demoButton} onPress={() => {
                  setSignInData({ email: 'demo@sportconnect.com', password: 'demo123' });
                }}>
                  <Text style={styles.demoButtonText}>Load Demo Credentials</Text>
                </TouchableOpacity>
              </View>

            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  keyboardAvoid: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 40 },
  formContainer: { backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: 24, padding: 30, shadowColor: '#000', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.1, shadowRadius: 40, elevation: 20 },
  header: { alignItems: 'center', marginBottom: 30 },
  logo: { fontSize: 32, fontWeight: '800', color: '#667eea', marginBottom: 8, letterSpacing: -1 },
  subtitle: { fontSize: 16, color: '#6B7280', fontWeight: '400' },
  socialContainer: { marginBottom: 25 },
  socialButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 16, paddingVertical: 14, paddingHorizontal: 20, marginBottom: 12, justifyContent: 'center' },
  socialIcon: { fontSize: 20, marginRight: 12 },
  socialText: { fontSize: 16, color: '#374151', fontWeight: '500' },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 25 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E5E7EB' },
  dividerText: { marginHorizontal: 16, color: '#9CA3AF', fontSize: 14, fontWeight: '500' },
  inputContainer: { marginBottom: 20, position: 'relative' },
  input: { backgroundColor: '#FAFAFA', borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 16, paddingHorizontal: 20, paddingVertical: 16, fontSize: 16, fontWeight: '400', color: '#374151' },
  inputIcon: { position: 'absolute', right: 16, top: 16, fontSize: 18 },
  optionsContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  rememberMeContainer: { flexDirection: 'row', alignItems: 'center' },
  checkbox: { width: 20, height: 20, borderWidth: 2, borderColor: '#D1D5DB', borderRadius: 4, marginRight: 8, justifyContent: 'center', alignItems: 'center' },
  checkboxChecked: { backgroundColor: '#667eea', borderColor: '#667eea' },
  checkmark: { color: 'white', fontSize: 12, fontWeight: 'bold' },
  rememberMeText: { fontSize: 14, color: '#374151' },
  forgotPasswordText: { fontSize: 14, color: '#667eea', fontWeight: '600' },
  buttonContainer: { marginBottom: 25 },
  signInButton: { borderRadius: 16, overflow: 'hidden', shadowColor: '#667eea', shadowOffset: { width: 0, height: 15 }, shadowOpacity: 0.4, shadowRadius: 30, elevation: 15 },
  buttonGradient: { paddingVertical: 18, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
  signUpContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  signUpText: { color: '#6B7280', fontSize: 15 },
  signUpLink: { color: '#667eea', fontSize: 15, fontWeight: '600' },
  demoContainer: { alignItems: 'center', paddingTop: 20, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  demoTitle: { fontSize: 14, color: '#6B7280', marginBottom: 10 },
  demoButton: { backgroundColor: '#F3F4F6', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  demoButtonText: { fontSize: 12, color: '#667eea', fontWeight: '600' },
  floatingShape: { position: 'absolute', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 50 },
});

export default SignInScreen;