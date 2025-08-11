// app/(tabs)/profile/edit-profile.tsx
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ProfileForm {
  name: string;
  email: string;
  bio: string;
  username: string;
}

const EditProfileScreen = () => {
  const router = useRouter();
  const [form, setForm] = useState<ProfileForm>({
    name: '',
    email: '',
    bio: '',
    username: ''
  });

  const handleChange = (field: keyof ProfileForm, value: string) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Link href="../" asChild>
            <TouchableOpacity>
              <Ionicons name="arrow-back" size={24} color="#8c58b1ff" />
            </TouchableOpacity>
          </Link>
          <Text style={styles.title}>Edit Profile</Text>
          <TouchableOpacity>
            <Text style={styles.saveButton}>Save</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={60} color="#8c58b1ff" />
          </View>
          <TouchableOpacity style={styles.changePhoto} onPress={() => router.push('/(tabs)/profile/Postscreen')}>
            <Text style={styles.changePhotoText}>Change Photo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={form.name}
            onChangeText={(text) => handleChange('name', text)}
            placeholder="Enter your name"
          />

          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            value={form.username}
            onChangeText={(text) => handleChange('username', text)}
            placeholder="Enter username"
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={form.email}
            onChangeText={(text) => handleChange('email', text)}
            placeholder="Enter email"
            keyboardType="email-address"
          />

          <Text style={styles.label}>Bio</Text>
          <TextInput
            style={[styles.input, styles.bioInput]}
            value={form.bio}
            onChangeText={(text) => handleChange('bio', text)}
            placeholder="Tell about yourself"
            multiline
            numberOfLines={3}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

interface Styles {
  container: object;
  header: object;
  title: object;
  saveButton: object;
  avatarContainer: object;
  avatar: object;
  changePhoto: object;
  changePhotoText: object;
  form: object;
  label: object;
  input: object;
  bioInput: object;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  saveButton: {
    color: '#8c58b1ff',
    fontWeight: '600',
    fontSize: 16,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  changePhoto: {
    padding: 5,
  },
  changePhotoText: {
    color: '#8c58b1ff',
    fontWeight: '500',
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  bioInput: {
    height: 80,
    textAlignVertical: 'top',
  },
});

export default EditProfileScreen;