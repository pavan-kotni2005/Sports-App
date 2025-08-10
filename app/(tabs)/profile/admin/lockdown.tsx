import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Switch } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const AdminLockdownScreen = () => {
  const [isLockdownActive, setIsLockdownActive] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [duration, setDuration] = useState('30');

  const handleToggleLockdown = () => {
    if (!isLockdownActive) {
      // Show confirmation before activating
      alert('Are you sure you want to activate emergency lockdown?');
    }
    setIsLockdownActive(!isLockdownActive);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Link href="../" asChild>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#d32f2f" />
          </TouchableOpacity>
        </Link>
        <Text style={styles.headerTitle}>Emergency Lockdown</Text>
      </View>

      <View style={styles.warningBanner}>
        <MaterialIcons name="warning" size={24} color="#d32f2f" />
        <Text style={styles.warningText}>
          This will temporarily disable access to the platform for all users
        </Text>
      </View>

      <View style={styles.lockdownToggle}>
        <View style={styles.toggleLeft}>
          <MaterialIcons name="lock-outline" size={24} color="#d32f2f" />
          <Text style={styles.toggleText}>Activate Lockdown Mode</Text>
        </View>
        <Switch
          value={isLockdownActive}
          onValueChange={handleToggleLockdown}
          trackColor={{ false: '#e0e0e0', true: '#d32f2f' }}
          thumbColor="#fff"
        />
      </View>

      {isLockdownActive && (
        <>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Lockdown Message</Text>
            <TextInput
              style={styles.messageInput}
              placeholder="Enter a custom message for users..."
              multiline
              numberOfLines={4}
              value={customMessage}
              onChangeText={setCustomMessage}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Duration (minutes)</Text>
            <TextInput
              style={styles.durationInput}
              keyboardType="numeric"
              value={duration}
              onChangeText={setDuration}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Affected Features</Text>
            <View style={styles.featureItem}>
              <MaterialIcons name="block" size={20} color="#d32f2f" />
              <Text style={styles.featureText}>All user logins disabled</Text>
            </View>
            <View style={styles.featureItem}>
              <MaterialIcons name="block" size={20} color="#d32f2f" />
              <Text style={styles.featureText}>Content posting suspended</Text>
            </View>
            <View style={styles.featureItem}>
              <MaterialIcons name="block" size={20} color="#d32f2f" />
              <Text style={styles.featureText}>API access restricted</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.confirmButton}>
            <Text style={styles.confirmButtonText}>Confirm Lockdown</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#d32f2f',
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#ffebee',
    margin: 16,
    borderRadius: 8,
  },
  warningText: {
    marginLeft: 8,
    color: '#d32f2f',
    fontWeight: '500',
    flex: 1,
  },
  lockdownToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    margin: 16,
    borderRadius: 8,
    elevation: 2,
  },
  toggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleText: {
    marginLeft: 16,
    fontSize: 16,
    fontWeight: '500',
    color: '#d32f2f',
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    margin: 16,
    borderRadius: 8,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#d32f2f',
    marginBottom: 12,
  },
  messageInput: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  durationInput: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  featureText: {
    marginLeft: 12,
    color: '#616161',
  },
  confirmButton: {
    backgroundColor: '#d32f2f',
    padding: 16,
    margin: 16,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 2,
  },
  confirmButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default AdminLockdownScreen;