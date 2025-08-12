import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';

interface FormData {
  fullName: string;
  username: string;
  email: string;
  password: string;
  role: string;
  game: string;
  gamerole: string;
  dob: Date;
  city: string;
  bio: string;
}

const SignupScreen = () => {
  const router = useRouter();
  const navigation = useNavigation();
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    username: '',
    email: '',
    password: '',
    role: 'player',
    game: '',
    gamerole: '',
    dob: new Date(),
    city: '',
    bio: '',
  });
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setFormData({ ...formData, dob: selectedDate });
    }
  };

  const handleSignUp = async () => {
    if (!formData.username || !formData.email || !formData.password) {
      Alert.alert("Error", "Please fill username, email and password.");
      return;
    }

    setIsLoading(true);
    try {
      const dob = formData.dob;
      const formattedDob = `${dob.getFullYear()}-${String(dob.getMonth() + 1).padStart(2, '0')}-${String(dob.getDate()).padStart(2, '0')}`;
      
      const dataToSend = {
        ...formData,
        dob: formattedDob,
      };

      const response = await fetch("http://192.168.1.101:8082/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        const responseData = await response.text();
        Alert.alert("Registration successful", "You can now sign in.");
        router.push('/signin');
      } else {
        const errorText = await response.text();
        Alert.alert("Registration failed", errorText);
      }
    } catch (error) {
      console.error("Error during registration:", error);
      Alert.alert("Error", "Something went wrong during registration");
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
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Join SportConnect</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#9CA3AF"
            value={formData.fullName}
            onChangeText={(text) => handleChange('fullName', text)}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#9CA3AF"
            value={formData.username}
            onChangeText={(text) => handleChange('username', text)}
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#9CA3AF"
            value={formData.email}
            onChangeText={(text) => handleChange('email', text)}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#9CA3AF"
            value={formData.password}
            onChangeText={(text) => handleChange('password', text)}
            secureTextEntry
          />
          
          <TextInput
            style={styles.input}
            placeholder="Game/Sport"
            placeholderTextColor="#9CA3AF"
            value={formData.game}
            onChangeText={(text) => handleChange('game', text)}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Your Role in the Game "
            placeholderTextColor="#9CA3AF"
            value={formData.gamerole}
            onChangeText={(text) => handleChange('gamerole', text)}
          />
          
          <TouchableOpacity 
            style={styles.input} 
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={styles.dateText}>{formData.dob.toLocaleDateString()}</Text>
          </TouchableOpacity>
          
          {showDatePicker && (
            <DateTimePicker
              value={formData.dob}
              mode="date"
              display="default"
              onChange={handleDateChange}
            />
          )}
          
          <TextInput
            style={styles.input}
            placeholder="City"
            placeholderTextColor="#9CA3AF"
            value={formData.city}
            onChangeText={(text) => handleChange('city', text)}
          />
          
          <TextInput
            style={[styles.input, styles.bioInput]}
            placeholder="Bio"
            placeholderTextColor="#9CA3AF"
            value={formData.bio}
            onChangeText={(text) => handleChange('bio', text)}
            multiline
          />
          
          <GradientButton
            label={isLoading ? "Creating Account..." : "Sign Up"}
            onPress={handleSignUp}
            disabled={isLoading}
          />
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/signin')}>
              <Text style={styles.footerLink}>Sign In</Text>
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
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  formContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 24,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 40,
    elevation: 20,
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 20,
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
  dateText: {
    color: '#374151',
  },
  bioInput: {
    height: 100,
    textAlignVertical: 'top',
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


export default SignupScreen;
