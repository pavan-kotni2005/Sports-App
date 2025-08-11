import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView,
  ScrollView, Animated, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const router = useRouter();

interface FormData {
  fullName: string; username: string; email: string; password: string;
  sport: string; role: string; dateOfBirth: Date; city: string; bio: string;
}

interface InputFieldProps {
  placeholder: string; value: string; onChangeText: (text: string) => void;
  secureTextEntry?: boolean; keyboardType?: 'default' | 'email-address';
  multiline?: boolean; icon?: string; animationDelay?: number;
}

interface RadioButtonProps {
  options: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
  animationDelay?: number;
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

const RadioButton: React.FC<RadioButtonProps> = ({ options, selectedValue, onSelect, animationDelay = 0 }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, { toValue: 1, duration: 600, delay: animationDelay, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={[styles.radioContainer, {
      transform: [{ translateX: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [-50, 0] }) }],
      opacity: animatedValue
    }]}>
      <View style={styles.radioHeader}>
        <Text style={styles.radioLabel}>Select Role</Text>
        <Text style={styles.inputIcon}>👤</Text>
      </View>
      <View style={styles.radioOptions}>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            style={styles.radioOption}
            onPress={() => onSelect(option)}
            activeOpacity={0.7}
          >
            <View style={[
              styles.radioCircle,
              selectedValue === option && styles.radioCircleSelected
            ]}>
              {selectedValue === option && <View style={styles.radioInner} />}
            </View>
            <Text style={[
              styles.radioText,
              selectedValue === option && styles.radioTextSelected
            ]}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </Animated.View>
  );
};

const InputField: React.FC<InputFieldProps> = ({ placeholder, value, onChangeText, secureTextEntry = false, keyboardType = 'default', multiline = false, icon, animationDelay = 0 }) => {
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
        style={[styles.input, multiline && styles.multilineInput]}
        placeholder={placeholder} placeholderTextColor="#9CA3AF" value={value}
        onChangeText={onChangeText} secureTextEntry={secureTextEntry} keyboardType={keyboardType}
        multiline={multiline} numberOfLines={multiline ? 3 : 1} onFocus={handleFocus} onBlur={handleBlur}
      />
      {icon && <Text style={styles.inputIcon}>{icon}</Text>}
    </Animated.View>
  );
};

const SignupScreen: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '', username: '', email: '', password: '', sport: '', role: '', dateOfBirth: new Date(), city: '', bio: ''
  });
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const titleAnimation = useRef(new Animated.Value(0)).current;
  const buttonAnimation = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(titleAnimation, { toValue: 1, duration: 1000, useNativeDriver: true }).start();
  }, []);

  const updateFormData = (key: keyof FormData, value: string | Date) => setFormData(prev => ({ ...prev, [key]: value }));
  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) updateFormData('dateOfBirth', selectedDate);
  };

  const handleSignup = async () => {
    if (!formData.fullName || !formData.email || !formData.password || !formData.role) {
      Alert.alert('Error', 'Please fill in all required fields including role selection');
      return;
    }
    setIsLoading(true);
    Animated.sequence([
      Animated.timing(buttonAnimation, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(buttonAnimation, { toValue: 1, duration: 100, useNativeDriver: true })
    ]).start();
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success', 'Account created successfully!');
    }, 2000);
  };

  const inputFields = [
    { placeholder: 'Full Name', key: 'fullName', icon: '👤' },
    { placeholder: 'Username', key: 'username', icon: '@' },
    { placeholder: 'Email', key: 'email', icon: '📧', keyboardType: 'email-address' },
    { placeholder: 'Password', key: 'password', icon: '🔒', secureTextEntry: true },
    { placeholder: 'Game/Sport', key: 'sport', icon: '⚽' },
    { placeholder: 'City', key: 'city', icon: '📍' },
    { placeholder: 'Bio', key: 'bio', icon: '✍️', multiline: true }
  ];

  const roleOptions = ['User', 'Coach', 'Admin'];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.gradient}>
        <FloatingShape delay={0} size={80} top="15%" left="10%" />
        <FloatingShape delay={2000} size={120} top="60%" left="75%" />
        <FloatingShape delay={4000} size={60} top="80%" left="20%" />

        <KeyboardAvoidingView style={styles.keyboardAvoid} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <View style={styles.formContainer}>
              <Animated.View style={[styles.header, {
                transform: [{ scale: titleAnimation.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }],
                opacity: titleAnimation
              }]}>
                <Text style={styles.logo}>SportConnect</Text>
                <Text style={styles.subtitle}>Connect with athletes worldwide</Text>
              </Animated.View>

              {inputFields.map((field, index) => (
                <InputField
                  key={field.key}
                  placeholder={field.placeholder}
                  value={formData[field.key as keyof FormData] as string}
                  onChangeText={(text) => updateFormData(field.key as keyof FormData, text)}
                  icon={field.icon}
                  animationDelay={(index + 1) * 100}
                  {...(field.keyboardType && { keyboardType: field.keyboardType as any })}
                  {...(field.secureTextEntry && { secureTextEntry: true })}
                  {...(field.multiline && { multiline: true })}
                />
              ))}

              <RadioButton
                options={roleOptions}
                selectedValue={formData.role}
                onSelect={(value) => updateFormData('role', value)}
                animationDelay={600}
              />


              <Animated.View style={[styles.buttonContainer, { transform: [{ scale: buttonAnimation }] }]}>
                <TouchableOpacity style={styles.signupButton} onPress={handleSignup} disabled={isLoading}>
                  <LinearGradient colors={['#667eea', '#764ba2']} style={styles.buttonGradient}>
                    <Text style={styles.buttonText}>{isLoading ? 'Creating Account...' : 'Sign Up'}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>

              <View style={styles.signInContainer}>
                <Text style={styles.signInText}>Already have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/signin')}>
                  <Text style={styles.signInLink}>Sign In</Text>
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
  header: { alignItems: 'center', marginBottom: 40 },
  logo: { fontSize: 32, fontWeight: '800', color: '#667eea', marginBottom: 8, letterSpacing: -1 },
  subtitle: { fontSize: 16, color: '#6B7280', fontWeight: '400' },
  inputContainer: { marginBottom: 20, position: 'relative' },
  input: { backgroundColor: '#FAFAFA', borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 16, paddingHorizontal: 20, paddingVertical: 16, fontSize: 16, fontWeight: '400', color: '#374151' },
  multilineInput: { height: 80, textAlignVertical: 'top' },
  inputIcon: { position: 'absolute', right: 16, top: 16, fontSize: 18 },
  
  // Radio Button Styles
  radioContainer: { marginBottom: 20 },
  radioHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  radioLabel: { fontSize: 16, fontWeight: '500', color: '#374151' },
  radioOptions: { backgroundColor: '#FAFAFA', borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 16, padding: 16 },
  radioOption: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 4 },
  radioCircle: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#D1D5DB', marginRight: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' },
  radioCircleSelected: { borderColor: '#667eea', backgroundColor: '#667eea' },
  radioInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FFFFFF' },
  radioText: { fontSize: 16, color: '#6B7280', fontWeight: '400' },
  radioTextSelected: { color: '#667eea', fontWeight: '500' },
  
  dateButton: { backgroundColor: '#FAFAFA', borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 16, paddingHorizontal: 20, paddingVertical: 16, marginBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dateButtonText: { fontSize: 16, color: '#374151', fontWeight: '400' },
  buttonContainer: { marginTop: 20, marginBottom: 30 },
  signupButton: { borderRadius: 16, overflow: 'hidden', shadowColor: '#667eea', shadowOffset: { width: 0, height: 15 }, shadowOpacity: 0.4, shadowRadius: 30, elevation: 15 },
  buttonGradient: { paddingVertical: 18, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
  signInContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  signInText: { color: '#6B7280', fontSize: 15 },
  signInLink: { color: '#667eea', fontSize: 15, fontWeight: '600' },
  floatingShape: { position: 'absolute', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 50 },
});

export default SignupScreen;