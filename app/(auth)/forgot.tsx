import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type ForgotPasswordStep = "email" | "otp" | "reset";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [step, setStep] = useState<ForgotPasswordStep>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();

  const sendOtp = async () => {
  if (!email) {
    Alert.alert("Error", "Please enter your email address");
    return;
  }
  
  setIsLoading(true);
  try {
    const response = await fetch("http://192.168.1.101:8082/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const result = await response.json();
    
    if (response.ok) {
      Alert.alert("Success", `OTP sent to ${email}`);
      setStep("otp");
    } else {
      Alert.alert("Error", result.message || "Failed to send OTP");
    }
  } catch (error) {
    Alert.alert("Error", "Failed to send OTP. Please try again later.");
  } finally {
    setIsLoading(false);
  }
};

const validateOtp = async () => {
  if (!otp) {
    Alert.alert("Error", "Please enter OTP");
    return;
  }
  
  setIsLoading(true);
  try {
    const response = await fetch("http://192.168.1.101:8082/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp }),
    });

    const result = await response.json();
    
    if (response.ok) {
      Alert.alert("Success", "OTP verified");
      setStep('reset');
    } else {
      Alert.alert("Error", result.message || "Invalid or expired OTP");
    }
  } catch (error) {
    Alert.alert("Error", "Something went wrong while verifying OTP. Try Later");
  } finally {
    setIsLoading(false);
  }
};

const updatePassword = async () => {
  if (!password || !confirmPassword) {
    Alert.alert("Error", "Please fill both password fields");
    return;
  }
  if (password !== confirmPassword) {
    Alert.alert("Error", "Passwords do not match");
    return;
  }
  
  setIsLoading(true);
  try {
    const response = await fetch("http://192.168.1.101:8082/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, newPassword: password, confirmPassword }),
    });

    const result = await response.json();
    
    if (response.ok) {
      Alert.alert("Success", result.message || "Password reset successfully", [
        { text: "OK", onPress: () => router.push("/signin") },
      ]);
    } else {
      Alert.alert("Error", result.message || "Failed to reset password");
    }
  } catch (error) {
    Alert.alert("Error", "Something went wrong while resetting password");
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
      style={styles.buttonContainer}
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
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.gradient}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.container}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.formContainer}>
              <Text style={styles.title}>Forgot Password</Text>

              {step === "email" && (
                <View style={styles.stepContainer}>
                  <Text style={styles.subtitle}>
                    Enter your email to receive an OTP
                  </Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#9CA3AF"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  <GradientButton
                    label={isLoading ? "Sending..." : "Send OTP"}
                    onPress={sendOtp}
                    disabled={isLoading}
                  />
                </View>
              )}

              {step === "otp" && (
                <View style={styles.stepContainer}>
                  <Text style={styles.subtitle}>Enter the OTP sent to your email</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="OTP"
                    placeholderTextColor="#9CA3AF"
                    value={otp}
                    onChangeText={setOtp}
                    keyboardType="numeric"
                    autoCapitalize="none"
                  />
                  <GradientButton
                    label={isLoading ? "Verifying..." : "Validate OTP"}
                    onPress={validateOtp}
                    disabled={isLoading}
                  />
                </View>
              )}

              {step === "reset" && (
                <View style={styles.stepContainer}>
                  <Text style={styles.subtitle}>Create a new password</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="New Password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                    autoCapitalize="none"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Confirm New Password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    autoCapitalize="none"
                  />
                  <GradientButton
                    label={isLoading ? "Updating..." : "Update Password"}
                    onPress={updatePassword}
                    disabled={isLoading}
                  />
                </View>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  formContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 24,
    padding: 30,
    marginHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 40,
    elevation: 20,
  },
  stepContainer: {
    width: "100%",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 20,
    textAlign: "center",
    color: "#667eea",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 25,
    textAlign: "center",
    color: "#6B7280",
  },
  input: {
    height: 50,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    paddingHorizontal: 20,
    marginBottom: 20,
    backgroundColor: "#FAFAFA",
    fontSize: 16,
    color: "#374151",
  },
  buttonContainer: {
    borderRadius: 16,
    overflow: "hidden",
    marginTop: 10,
    shadowColor: "#667eea",
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 15,
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});