import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView,
  ScrollView, Animated, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const router = useRouter();
interface ForgotPasswordProps {
  onBackToSignIn?: () => void;
}

enum ScreenState {
  ENTER_EMAIL = 'ENTER_EMAIL',
  EMAIL_SENT = 'EMAIL_SENT',
  VERIFY_CODE = 'VERIFY_CODE',
  RESET_PASSWORD = 'RESET_PASSWORD',
  SUCCESS = 'SUCCESS'
}

interface FormData {
  email: string;
  verificationCode: string;
  newPassword: string;
  confirmPassword: string;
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

const InputField: React.FC<{
  placeholder: string; value: string; onChangeText: (text: string) => void;
  secureTextEntry?: boolean; keyboardType?: 'default' | 'email-address' | 'numeric';
  icon?: string; animationDelay?: number; maxLength?: number;
}> = ({ placeholder, value, onChangeText, secureTextEntry = false, keyboardType = 'default', icon, animationDelay = 0, maxLength }) => {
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
        style={[styles.input, keyboardType === 'numeric' && styles.codeInput]}
        placeholder={placeholder} placeholderTextColor="#9CA3AF" value={value}
        onChangeText={onChangeText} secureTextEntry={secureTextEntry} keyboardType={keyboardType}
        onFocus={handleFocus} onBlur={handleBlur} maxLength={maxLength}
        textAlign={keyboardType === 'numeric' ? 'center' : 'left'}
      />
      {icon && <Text style={styles.inputIcon}>{icon}</Text>}
    </Animated.View>
  );
};

const ForgotPasswordScreen: React.FC<ForgotPasswordProps> = ({ onBackToSignIn }) => {
  const [currentState, setCurrentState] = useState<ScreenState>(ScreenState.ENTER_EMAIL);
  const [formData, setFormData] = useState<FormData>({
    email: '',
    verificationCode: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  
  const titleAnimation = useRef(new Animated.Value(0)).current;
  const buttonAnimation = useRef(new Animated.Value(1)).current;
  const contentAnimation = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(titleAnimation, { toValue: 1, duration: 1000, useNativeDriver: true }).start();
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const updateFormData = (key: keyof FormData, value: string) => setFormData(prev => ({ ...prev, [key]: value }));

  const animateStateTransition = (callback: () => void) => {
    Animated.sequence([
      Animated.timing(contentAnimation, { toValue: 0, duration: 200, useNativeDriver: true }),
      Animated.timing(contentAnimation, { toValue: 1, duration: 300, useNativeDriver: true })
    ]).start();
    setTimeout(callback, 200);
  };

  const handleSendEmail = async () => {
    if (!formData.email) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    Animated.sequence([
      Animated.timing(buttonAnimation, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(buttonAnimation, { toValue: 1, duration: 100, useNativeDriver: true })
    ]).start();

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setCountdown(60);
      animateStateTransition(() => setCurrentState(ScreenState.EMAIL_SENT));
    }, 2000);
  };

  const handleVerifyCode = async () => {
    if (!formData.verificationCode || formData.verificationCode.length !== 6) {
      Alert.alert('Error', 'Please enter the 6-digit verification code');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      animateStateTransition(() => setCurrentState(ScreenState.RESET_PASSWORD));
    }, 1500);
  };

  const handleResetPassword = async () => {
    if (!formData.newPassword || formData.newPassword.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      animateStateTransition(() => setCurrentState(ScreenState.SUCCESS));
    }, 2000);
  };

  const handleResendCode = () => {
    if (countdown > 0) return;
    setCountdown(60);
    Alert.alert('Code Sent', 'A new verification code has been sent to your email');
  };

  const renderContent = () => {
    switch (currentState) {
      case ScreenState.ENTER_EMAIL:
        return (
          <Animated.View style={[styles.contentContainer, { opacity: contentAnimation }]}>
            <View style={styles.iconContainer}>
              <Text style={styles.mainIcon}>📧</Text>
            </View>
            <Text style={styles.title}>Forgot Password?</Text>
            <Text style={styles.description}>
              Enter your email address and we'll send you a verification code to reset your password.
            </Text>
            
            <InputField
              placeholder="Email Address"
              value={formData.email}
              onChangeText={(text) => updateFormData('email', text)}
              keyboardType="email-address"
              icon="📧"
              animationDelay={200}
            />

            <TouchableOpacity
              style={[styles.actionButton, isLoading && styles.disabledButton]}
              onPress={handleSendEmail}
              disabled={isLoading}
            >
              <LinearGradient colors={['#667eea', '#764ba2']} style={styles.buttonGradient}>
                <Text style={styles.buttonText}>
                  {isLoading ? 'Sending...' : 'Send Verification Code'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        );

      case ScreenState.EMAIL_SENT:
        return (
          <Animated.View style={[styles.contentContainer, { opacity: contentAnimation }]}>
            <View style={styles.iconContainer}>
              <Text style={styles.mainIcon}>✉️</Text>
            </View>
            <Text style={styles.title}>Check Your Email</Text>
            <Text style={styles.description}>
              We've sent a 6-digit verification code to{'\n'}
              <Text style={styles.emailText}>{formData.email}</Text>
            </Text>
            
            <InputField
              placeholder="Enter 6-digit code"
              value={formData.verificationCode}
              onChangeText={(text) => updateFormData('verificationCode', text.replace(/[^0-9]/g, ''))}
              keyboardType="numeric"
              icon="🔢"
              animationDelay={200}
              maxLength={6}
            />

            <TouchableOpacity
              style={[styles.actionButton, isLoading && styles.disabledButton]}
              onPress={handleVerifyCode}
              disabled={isLoading}
            >
              <LinearGradient colors={['#667eea', '#764ba2']} style={styles.buttonGradient}>
                <Text style={styles.buttonText}>
                  {isLoading ? 'Verifying...' : 'Verify Code'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.resendButton, countdown > 0 && styles.disabledResendButton]}
              onPress={handleResendCode}
              disabled={countdown > 0}
            >
              <Text style={[styles.resendText, countdown > 0 && styles.disabledResendText]}>
                {countdown > 0 ? `Resend code in ${countdown}s` : 'Resend verification code'}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        );

      case ScreenState.RESET_PASSWORD:
        return (
          <Animated.View style={[styles.contentContainer, { opacity: contentAnimation }]}>
            <View style={styles.iconContainer}>
              <Text style={styles.mainIcon}>🔐</Text>
            </View>
            <Text style={styles.title}>Create New Password</Text>
            <Text style={styles.description}>
              Your new password must be different from your previous password.
            </Text>
            
            <InputField
              placeholder="New Password"
              value={formData.newPassword}
              onChangeText={(text) => updateFormData('newPassword', text)}
              secureTextEntry
              icon="🔒"
              animationDelay={200}
            />

            <InputField
              placeholder="Confirm New Password"
              value={formData.confirmPassword}
              onChangeText={(text) => updateFormData('confirmPassword', text)}
              secureTextEntry
              icon="🔒"
              animationDelay={300}
            />

            <TouchableOpacity
              style={[styles.actionButton, isLoading && styles.disabledButton]}
              onPress={handleResetPassword}
              disabled={isLoading}
            >
              <LinearGradient colors={['#667eea', '#764ba2']} style={styles.buttonGradient}>
                <Text style={styles.buttonText}>
                  {isLoading ? 'Updating...' : 'Update Password'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        );

      case ScreenState.SUCCESS:
        return (
          <Animated.View style={[styles.contentContainer, { opacity: contentAnimation }]}>
            <View style={styles.iconContainer}>
              <Text style={styles.mainIcon}>✅</Text>
            </View>
            <Text style={styles.title}>Password Reset Successful!</Text>
            <Text style={styles.description}>
              Your password has been successfully updated. You can now sign in with your new password.
            </Text>
            
            <TouchableOpacity style={styles.actionButton} onPress={ ()=> {router.push('/(auth)/signin') } }>
              <LinearGradient colors={['#10b981', '#059669']} style={styles.buttonGradient}>
                <Text style={styles.buttonText}>Back to Sign In</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.gradient}>
        <FloatingShape delay={0} size={80} top="15%" left="10%" />
        <FloatingShape delay={2000} size={120} top="60%" left="75%" />
        <FloatingShape delay={4000} size={60} top="80%" left="20%" />

        <KeyboardAvoidingView style={styles.keyboardAvoid} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            
            

            {/* Main Form Container */}
            <Animated.View style={[styles.formContainer, { transform: [{ scale: buttonAnimation }] }]}>
              {renderContent()}
            </Animated.View>

            {/* Progress Indicator */}
            <View style={styles.progressContainer}>
              {[ScreenState.ENTER_EMAIL, ScreenState.EMAIL_SENT, ScreenState.RESET_PASSWORD, ScreenState.SUCCESS].map((state, index) => (
                <View
                  key={state}
                  style={[
                    styles.progressDot,
                    index <= Object.values(ScreenState).indexOf(currentState) && styles.progressDotActive
                  ]}
                />
              ))}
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
  backButton: { alignSelf: 'flex-start', marginBottom: 20, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 20 },
  backButtonText: { color: 'white', fontSize: 16, fontWeight: '500' },
  formContainer: { backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: 24, padding: 30, shadowColor: '#000', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.1, shadowRadius: 40, elevation: 20, minHeight: 400 },
  contentContainer: { alignItems: 'center' },
  iconContainer: { marginBottom: 20 },
  mainIcon: { fontSize: 60 },
  title: { fontSize: 24, fontWeight: '800', color: '#374151', marginBottom: 12, textAlign: 'center' },
  description: { fontSize: 16, color: '#6B7280', textAlign: 'center', lineHeight: 24, marginBottom: 30 },
  emailText: { fontWeight: '600', color: '#667eea' },
  inputContainer: { marginBottom: 20, position: 'relative', width: '100%' },
  input: { backgroundColor: '#FAFAFA', borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 16, paddingHorizontal: 20, paddingVertical: 16, fontSize: 16, fontWeight: '400', color: '#374151', width: '100%' },
  codeInput: { letterSpacing: 4, fontSize: 20, fontWeight: '600' },
  inputIcon: { position: 'absolute', right: 16, top: 16, fontSize: 18 },
  actionButton: { width: '100%', borderRadius: 16, overflow: 'hidden', shadowColor: '#667eea', shadowOffset: { width: 0, height: 15 }, shadowOpacity: 0.4, shadowRadius: 30, elevation: 15, marginBottom: 20 },
  disabledButton: { opacity: 0.7 },
  buttonGradient: { paddingVertical: 18, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
  resendButton: { alignSelf: 'center', paddingVertical: 10 },
  resendText: { color: '#667eea', fontSize: 14, fontWeight: '600', textDecorationLine: 'underline' },
  disabledResendButton: { opacity: 0.5 },
  disabledResendText: { color: '#9CA3AF', textDecorationLine: 'none' },
  progressContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  progressDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255, 255, 255, 0.3)', marginHorizontal: 4 },
  progressDotActive: { backgroundColor: 'rgba(255, 255, 255, 0.8)' },
  floatingShape: { position: 'absolute', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 50 },
});

export default ForgotPasswordScreen;