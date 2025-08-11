// app/(tabs)/profile/help.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type helpTopics = {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const HelpScreen = () => {
  const helpTopics : helpTopics[] = [
    { title: 'Account Settings', icon: 'settings-outline' },
    { title: 'Privacy Concerns', icon: 'lock-closed-outline' },
    { title: 'Payment Issues', icon: 'card-outline' },
    { title: 'Report a Problem', icon: 'flag-outline' },
    { title: 'Contact Support', icon: 'chatbubbles-outline' },
    { title: 'FAQs', icon: 'help-circle-outline' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#8c58b1ff" />
          </TouchableOpacity>
        <Text style={styles.title}>Help Center</Text>
        <View style={{ width: 24 }} /> {/* Spacer for alignment */}
      </View>

      <View style={styles.content}>
        {helpTopics.map((topic, index) => (
          <TouchableOpacity key={index} style={styles.topicItem}>
            <Ionicons name={topic.icon} size={24} color="#8c58b1ff" />
            <Text style={styles.topicText}>{topic.title}</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.contactBox}>
        <Text style={styles.contactTitle}>Need more help?</Text>
        <Text style={styles.contactText}>Our support team is available 24/7</Text>
        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>Contact Us</Text>
        </TouchableOpacity>
      </View>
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
  content: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    marginBottom: 20,
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  topicText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    color: '#333',
  },
  contactBox: {
    backgroundColor: '#8c58b1ff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  contactTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  contactText: {
    color: '#eee',
    fontSize: 14,
    marginBottom: 15,
    textAlign: 'center',
  },
  contactButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
  },
  contactButtonText: {
    color: '#8c58b1ff',
    fontWeight: '600',
  },
});

export default HelpScreen;