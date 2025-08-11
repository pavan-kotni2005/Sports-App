// app/(tabs)/profile/about.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AboutScreen = () => {
  const openWebsite = () => {
    Linking.openURL('https://example.com');
  };

  const openPrivacyPolicy = () => {
    Linking.openURL('https://example.com/privacy');
  };

  const openTerms = () => {
    Linking.openURL('https://example.com/terms');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
          <TouchableOpacity onPress={
              () => router.back()
          }>
            <Ionicons name="arrow-back" size={24} color="#8c58b1ff" />
          </TouchableOpacity>
        <Text style={styles.title}>About</Text>
        <View style={{ width: 24 }} /> {/* Spacer for alignment */}
      </View>

      <View style={styles.logoContainer}>
        <View style={styles.logo}>
          <Ionicons name="cube" size={50} color="#8c58b1ff" />
        </View>
        <Text style={styles.appName}>MyApp</Text>
        <Text style={styles.version}>Version 2.4.1</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Story</Text>
        <Text style={styles.sectionText}>Founded in 2023, MyApp is dedicated to creating beautiful experiences for our users. </Text>
        <Text style={styles.sectionText}>
          We believe in simplicity, quality, and putting our community first.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Connect With Us</Text>
        <TouchableOpacity style={styles.linkItem} onPress={openWebsite}>
          <Ionicons name="globe-outline" size={22} color="#8c58b1ff" />
          <Text style={styles.linkText}>Visit our website</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkItem}>
          <Ionicons name="logo-twitter" size={22} color="#8c58b1ff" />
          <Text style={styles.linkText}>Follow on Twitter</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkItem}>
          <Ionicons name="logo-instagram" size={22} color="#8c58b1ff" />
          <Text style={styles.linkText}>Follow on Instagram</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Legal</Text>
        <TouchableOpacity style={styles.linkItem} onPress={openPrivacyPolicy}>
          <Text style={styles.linkText}>Privacy Policy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkItem} onPress={openTerms}>
          <Text style={styles.linkText}>Terms of Service</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.copyright}>© 2023 MyApp Inc. All rights reserved.</Text>
    </SafeAreaView>
  );
};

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
    marginBottom: 25,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  appName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  version: {
    color: '#777',
    fontSize: 14,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    marginBottom: 10,
  },
  sectionText: {
    color: '#666',
    lineHeight: 22,
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  linkText: {
    marginLeft: 10,
    color: '#333',
    fontSize: 16,
    flex: 1,
  },
  copyright: {
    textAlign: 'center',
    color: '#999',
    marginTop: 10,
    marginBottom: 20,
  },
});

export default AboutScreen;