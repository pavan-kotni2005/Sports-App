import { View, Alert, Text, TextInput, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const SignInScreen = () => {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please enter both username and password');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("http://192.168.1.101:8082/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const token = await response.text();
      
      if (response.ok) {
        if (token !== "failure") {
          await AsyncStorage.setItem('jwtToken', token);
          Alert.alert('Success', 'Logged in successfully!');
          router.push('/(tabs)/home' as any); // Adjust this route as needed
        } else {
          Alert.alert('Login Failed', 'Invalid username or password');
        }
      } else {
        Alert.alert('Login Failed', 'Server error, please try again later');
      }
    } catch (error) {
      Alert.alert('Error', 'Network error, please try again later');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const GradientButton = ({ 
    label, 
    onPress,
    disabled = false 
  }: {
    label: string;
    onPress: () => void;
    disabled?: boolean;
  }) => (
    <TouchableOpacity 
      onPress={onPress} 
      disabled={disabled}
      style={[styles.buttonContainer, disabled && styles.buttonDisabled]}
    >
      <LinearGradient 
        colors={disabled ? ['#cccccc', '#999999'] : ['#667eea', '#764ba2']}
        style={styles.buttonGradient}
      >
        <Text style={styles.buttonText}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Sign In to SportConnect</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#9CA3AF"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#9CA3AF"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          
          <GradientButton
            label={isLoading ? "Signing In..." : "Sign In"}
            onPress={handleSignIn}
            disabled={isLoading}
          />
          
          <TouchableOpacity onPress={() => router.push('/forgot')}>
            <Text style={styles.linkText}>Forgot Password?</Text>
          </TouchableOpacity>
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/signup')}>
              <Text style={styles.footerLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  formContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 24,
    padding: 30,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 40,
    elevation: 20,
  },
  logo: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 30,
    textAlign: 'center',
    color: '#667eea',
  },
  input: {
    height: 50,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    paddingHorizontal: 20,
    marginBottom: 15,
    backgroundColor: '#FAFAFA',
    fontSize: 16,
    color: '#374151',
  },
  buttonContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 10,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 15,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  linkText: {
    color: '#667eea',
    textAlign: 'center',
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    color: '#6B7280',
    fontSize: 15,
  },
  footerLink: {
    color: '#667eea',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default SignInScreen;