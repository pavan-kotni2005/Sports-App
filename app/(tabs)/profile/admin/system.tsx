import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const AdminSystemScreen = () => {
  const [settings, setSettings] = useState({
    maintenanceMode: false,
    signupsEnabled: true,
    contentUploads: true,
    strictModeration: false,
    cacheEnabled: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const systemSettings = [
    {
      title: 'Maintenance Mode',
      description: 'Temporarily take the system offline for maintenance',
      icon: <MaterialIcons name="build" size={24} color="#5e35b1" />,
      value: settings.maintenanceMode,
      onToggle: () => toggleSetting('maintenanceMode'),
      isDanger: true,
    },
    {
      title: 'Allow New Signups',
      description: 'Enable/disable new user registration',
      icon: <MaterialIcons name="person-add" size={24} color="#5e35b1" />,
      value: settings.signupsEnabled,
      onToggle: () => toggleSetting('signupsEnabled'),
    },
    {
      title: 'Content Uploads',
      description: 'Allow users to upload new content',
      icon: <Ionicons name="cloud-upload" size={24} color="#5e35b1" />,
      value: settings.contentUploads,
      onToggle: () => toggleSetting('contentUploads'),
    },
    {
      title: 'Strict Moderation',
      description: 'Enable automatic content filtering',
      icon: <MaterialIcons name="security" size={24} color="#5e35b1" />,
      value: settings.strictModeration,
      onToggle: () => toggleSetting('strictModeration'),
    },
    {
      title: 'Enable Caching',
      description: 'Improve performance with content caching',
      icon: <MaterialIcons name="cached" size={24} color="#5e35b1" />,
      value: settings.cacheEnabled,
      onToggle: () => toggleSetting('cacheEnabled'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Link href="../" asChild>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#5e35b1" />
          </TouchableOpacity>
        </Link>
        <Text style={styles.headerTitle}>System Configuration</Text>
      </View>

      <View style={styles.warningBanner}>
        <MaterialIcons name="warning" size={20} color="#ffa000" />
        <Text style={styles.warningText}>
          Changes to these settings affect all users
        </Text>
      </View>

      {systemSettings.map((item, index) => (
        <View key={index} style={[
          styles.settingItem,
          item.isDanger && styles.dangerItem
        ]}>
          <View style={styles.settingLeft}>
            <View style={styles.settingIcon}>
              {item.icon}
            </View>
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>{item.title}</Text>
              <Text style={styles.settingDescription}>{item.description}</Text>
            </View>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onToggle}
            trackColor={{ false: '#e0e0e0', true: '#5e35b1' }}
            thumbColor="#fff"
          />
        </View>
      ))}

      <TouchableOpacity style={styles.saveButton}>
        <Text style={styles.saveButtonText}>Save Changes</Text>
      </TouchableOpacity>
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
    color: '#333',
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff8e1',
    margin: 16,
    borderRadius: 8,
  },
  warningText: {
    marginLeft: 8,
    color: '#ff8f00',
    fontWeight: '500',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    elevation: 1,
  },
  dangerItem: {
    borderLeftWidth: 4,
    borderLeftColor: '#d32f2f',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ede7f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
    color: '#757575',
  },
  saveButton: {
    backgroundColor: '#5e35b1',
    padding: 16,
    margin: 16,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 2,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default AdminSystemScreen;