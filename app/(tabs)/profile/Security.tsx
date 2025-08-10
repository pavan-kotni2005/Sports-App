import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Interface definitions
interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  isAdmin: boolean;
  securityQuestions?: SecurityQuestion[];
}

interface SecurityQuestion {
  question: string;
  answer: string;
}

interface SecurityScreenProps {
  currentUser: User;
  allUsers?: User[];
  onPasswordChange?: (userId: string, newPassword: string) => void;
  onResetPassword?: (adminId: string, userId: string, newPassword: string) => void;
}

const SecurityScreen: React.FC<SecurityScreenProps> = ({
  currentUser,
  allUsers = [],
  onPasswordChange = () => {},
  onResetPassword = () => {}
}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [showAdminControls, setShowAdminControls] = useState(false);

  const handleChangePassword = () => {
    if (!currentUser.isAdmin) {
      // Regular user password change
      if (currentPassword !== currentUser.password) {
        Alert.alert('Error', 'Current password is incorrect');
        return;
      }
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (newPassword.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters');
      return;
    }

    if (currentUser.isAdmin && selectedUserId) {
      // Admin resetting another user's password
      onResetPassword(currentUser.id, selectedUserId, newPassword);
      Alert.alert('Success', 'Password reset successfully');
    } else {
      // Regular user or admin changing their own password
      onPasswordChange(currentUser.id, newPassword);
      Alert.alert('Success', 'Password changed successfully');
    }

    // Reset form
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Link href="../" asChild>
          <TouchableOpacity>
            <Ionicons name="arrow-back" size={24} color="#8c58b1ff" />
          </TouchableOpacity>
        </Link>
        <Text style={styles.title}>
          {currentUser.isAdmin ? 'Security Administration' : 'Account Security'}
        </Text>
        {currentUser.isAdmin && (
          <TouchableOpacity onPress={() => setShowAdminControls(!showAdminControls)}>
            <Ionicons 
              name={showAdminControls ? 'eye-off' : 'eye'} 
              size={24} 
              color="#8c58b1ff" 
            />
          </TouchableOpacity>
        )}
      </View>

      {currentUser.isAdmin && showAdminControls && (
        <>
          <Text style={styles.sectionTitle}>Admin Controls</Text>
          <Text style={styles.label}>Select User</Text>
          <View style={styles.pickerContainer}>
            {allUsers.map(user => (
              <TouchableOpacity
                key={user.id}
                style={[
                  styles.userOption,
                  selectedUserId === user.id && styles.selectedUserOption
                ]}
                onPress={() => setSelectedUserId(user.id)}
              >
                <Text style={styles.userOptionText}>
                  {user.name} ({user.email})
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      <Text style={styles.sectionTitle}>
        {currentUser.isAdmin && selectedUserId ? 'Reset User Password' : 'Change Password'}
      </Text>

      {!currentUser.isAdmin && (
        <>
          <Text style={styles.label}>Current Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter current password"
            secureTextEntry
            value={currentPassword}
            onChangeText={setCurrentPassword}
          />
        </>
      )}

      <Text style={styles.label}>New Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter new password"
        secureTextEntry
        value={newPassword}
        onChangeText={setNewPassword}
      />

      <Text style={styles.label}>Confirm New Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Confirm new password"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleChangePassword}>
        <Text style={styles.buttonText}>
          {currentUser.isAdmin && selectedUserId ? 'Reset Password' : 'Update Password'}
        </Text>
      </TouchableOpacity>

      {currentUser.securityQuestions && currentUser.securityQuestions.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Security Questions</Text>
          {currentUser.securityQuestions.map((question, index) => (
            <View key={index} style={styles.questionContainer}>
              <Text style={styles.questionText}>{question.question}</Text>
              <Text style={styles.answerText}>••••••••</Text>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
};

// Styles with TypeScript interface
interface Styles {
  container: object;
  header: object;
  title: object;
  sectionTitle: object;
  label: object;
  input: object;
  button: object;
  buttonText: object;
  pickerContainer: object;
  userOption: object;
  selectedUserOption: object;
  userOptionText: object;
  questionContainer: object;
  questionText: object;
  answerText: object;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 15,
    color: '#333',
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: '#8c58b1ff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pickerContainer: {
    marginBottom: 20,
  },
  userOption: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedUserOption: {
    borderColor: '#8c58b1ff',
    backgroundColor: '#f3e9f7',
  },
  userOptionText: {
    fontSize: 14,
  },
  questionContainer: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 10,
  },
  questionText: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  answerText: {
    color: '#666',
  },
});


export default SecurityScreen;