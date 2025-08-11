import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { Link, RelativePathString, useRouter } from 'expo-router';
import { Ionicons, MaterialIcons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

type AdminSettingsItem = {
  title: string;
  icon: React.ReactNode;
  route?: string;
  isToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (value: boolean) => void;
  isDanger?: boolean;
  description: string;
};

type SettingsSection = {
  title: string;
  items: AdminSettingsItem[];
};

const AdminSettingsScreen = () => {
  const router = useRouter();
  const [settings, setSettings] = useState({
    analyticsEnabled: true,
    adminMode: true,
    contentFiltering: false,
    strictMode: false,
  });

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Logout", 
          onPress: () => router.replace("/") 
        }
      ]
    );
  };

  const settingsSections: SettingsSection[] = [
    {
      title: 'Administration',
      items: [
        {
          title: 'User Management',
          icon: <Ionicons name="people-outline" size={24} color="#5e35b1" />,
          route: '/(tabs)/profile/admin/userscreen',
          description: 'Manage user accounts and permissions',
        },
        {
          title: 'Content Moderation',
          icon: <MaterialCommunityIcons name="shield-account" size={24} color="#5e35b1" />,
          route: '/(tabs)/profile/admin/moderation',
          description: 'Review and moderate user content',
        },
        {
          title: 'System Configuration',
          icon: <Ionicons name="settings-outline" size={24} color="#5e35b1" />,
          route: '/(tabs)/profile/admin/system',
          description: 'Configure platform settings',
        },
      ],
    },
    {
      title: 'Features',
      items: [
        {
          title: 'Analytics Dashboard',
          icon: <Ionicons name="analytics-outline" size={24} color="#5e35b1" />,
          isToggle: true,
          toggleValue: settings.analyticsEnabled,
          onToggle: (value) => setSettings({ ...settings, analyticsEnabled: value }),
          description: 'Enable/disable analytics collection',
        },
        {
          title: 'Admin Mode',
          icon: <MaterialIcons name="admin-panel-settings" size={24} color="#5e35b1" />,
          isToggle: true,
          toggleValue: settings.adminMode,
          onToggle: (value) => setSettings({ ...settings, adminMode: value }),
          description: 'Toggle admin privileges',
        },
      ],
    },
    {
      title: 'Security',
      items: [
        {
          title: 'Audit Logs',
          icon: <Feather name="activity" size={24} color="#5e35b1" />,
          route: '/(tabs)/profile/admin/audit',
          description: 'View all administrative actions',
        },
        {
          title: 'Emergency Lockdown',
          icon: <MaterialIcons name="lock-outline" size={24} color="#d32f2f" />,
          route: '/(tabs)/profile/admin/lockdown',
          isDanger: true,
          description: 'Temporarily disable the platform',
        },
      ],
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
        <Text style={styles.headerTitle}>Admin Console</Text>
      </View>

      <View style={styles.adminBadge}>
        <MaterialIcons name="verified" size={20} color="#388e3c" />
        <Text style={styles.adminBadgeText}>SUPER ADMIN</Text>
      </View>

      {settingsSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={styles.sectionContent}>
            {section.items.map((item, itemIndex) => (
              <Link key={itemIndex} href={item.route || '' as any} asChild>
                <TouchableOpacity style={[styles.optionItem, item.isDanger && styles.dangerOption]}>
                  <View style={styles.optionLeft}>
                    <View style={[styles.optionIcon, item.isDanger && styles.dangerIcon]}>
                      {item.icon}
                    </View>
                    <View style={styles.optionTextContainer}>
                      <Text style={[styles.optionTitle, item.isDanger && styles.dangerText]}>
                        {item.title}
                      </Text>
                      <Text style={styles.optionDescription}>{item.description}</Text>
                    </View>
                  </View>
                  {item.isToggle ? (
                    <Switch
                      value={item.toggleValue}
                      onValueChange={item.onToggle}
                      trackColor={{ false: '#e0e0e0', true: '#5e35b1' }}
                      thumbColor="#fff"
                    />
                  ) : (
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={item.isDanger ? '#d32f2f' : '#9e9e9e'}
                    />
                  )}
                </TouchableOpacity>
              </Link>
            ))}
          </View>
        </View>
      ))}

      {/* Logout Button */}
      <TouchableOpacity 
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <MaterialIcons name="logout" size={24} color="#d32f2f" />
        <Text style={styles.logoutText}>Logout</Text>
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
  adminBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    backgroundColor: '#e8f5e9',
    margin: 16,
    borderRadius: 20,
  },
  adminBadgeText: {
    marginLeft: 6,
    color: '#388e3c',
    fontWeight: '600',
    fontSize: 14,
  },
  section: {
    marginTop: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionTitle: {
    padding: 16,
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    backgroundColor: '#fafafa',
  },
  sectionContent: {
    paddingHorizontal: 8,
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dangerOption: {
    borderBottomColor: '#ffebee',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ede7f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  dangerIcon: {
    backgroundColor: '#ffebee',
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 2,
  },
  dangerText: {
    color: '#d32f2f',
  },
  optionDescription: {
    fontSize: 13,
    color: '#757575',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffebee',
    elevation: 1,
  },
  logoutText: {
    color: '#d32f2f',
    fontWeight: '600',
    marginLeft: 8,
    fontSize: 16,
  },
});

export default AdminSettingsScreen;