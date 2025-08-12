// app/(tabs)/profile/SettingScreen.tsx
import { Feather, Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingScreen = () => {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  const iconColor = '#8c58b1ff';
  const iconSize = 24;

  const PROFILE_ROUTES = {
    EDIT_PROFILE: '/(tabs)/profile/edit-profile',
    LIKES: '/(tabs)/profile/likes',
    SAVED: '/(tabs)/profile/saved',
    SECURITY: '/(tabs)/profile/Security',
    HELP: '/(tabs)/profile/help',
    ABOUT: '/(tabs)/profile/about',
  } as const;

  const settingsOptions = [
    { 
      title: 'Edit Profile', 
      icon: <Ionicons name="person" size={iconSize} color={iconColor} />,
      route: PROFILE_ROUTES.EDIT_PROFILE 
    },
    { 
      title: 'Likes', 
      icon: <Ionicons name="heart" size={iconSize} color={iconColor} />,
      route: PROFILE_ROUTES.LIKES 
    },
    { 
      title: 'Saved', 
      icon: <MaterialIcons name="bookmark" size={iconSize} color={iconColor} />,
      route: PROFILE_ROUTES.SAVED 
    },
    { 
      title: 'Security', 
      icon: <MaterialCommunityIcons name="shield-lock" size={iconSize} color={iconColor} />,
      route: PROFILE_ROUTES.SECURITY 
    },
    { 
      title: 'Help', 
      icon: <Feather name="help-circle" size={iconSize} color={iconColor} />,
      route: PROFILE_ROUTES.HELP 
    },
    { 
      title: 'About', 
      icon: <Ionicons name="information-circle" size={iconSize} color={iconColor} />,
      route: PROFILE_ROUTES.ABOUT 
    },
  ];

  return (
    <SafeAreaView style={{
      flex: 1,
    }}>
    <ScrollView style={styles.container}>
      <View style={styles.header}>
              <Link href="../" asChild>
                <TouchableOpacity>
                  <Ionicons name="arrow-back" size={24} color="#8c58b1ff" />
                </TouchableOpacity>
              </Link>
              <Text style={styles.title}>Settings</Text>
              <View style={{ width: 24 }} /> {/* Spacer for alignment */}
            </View>
      
      {/* Account Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        {settingsOptions.map((item, index) => (
          <Link key={index} href={item.route} asChild>
            <TouchableOpacity style={styles.option}>
              <View style={styles.iconContainer}>
                {item.icon}
                <Text style={styles.optionText}>{item.title}</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </Link>
        ))}
      </View>

      {/* Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons name="moon" size={iconSize} color={iconColor} />
            <Text style={styles.optionText}>Dark Mode</Text>
          </View>
          <Switch 
            value={darkMode} 
            onValueChange={setDarkMode}
            trackColor={{ false: '#767577', true: '#8c58b1' }}
            thumbColor={darkMode ? '#f5f5f5' : '#f4f3f4'}
          />
        </View>
        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons name="notifications" size={iconSize} color={iconColor} />
            <Text style={styles.optionText}>Notifications</Text>
          </View>
          <Switch 
            value={notificationsEnabled} 
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: '#767577', true: '#8c58b1' }}
            thumbColor={notificationsEnabled ? '#f5f5f5' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* Log Out Button */}
      <TouchableOpacity 
        style={styles.logoutButton} 
        onPress={() => router.push('/(auth)/signin')}
      >
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#eeeaefff', 
    padding: 15 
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
  
  section: { 
    marginBottom: 25, 
    backgroundColor: '#fff', 
    borderRadius: 12, 
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: { 
    fontWeight: '600', 
    color: '#555', 
    marginBottom: 12,
    fontSize: 16,
  },
  option: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionText: { 
    fontSize: 16,
    color: '#333'
  },
  arrow: { 
    fontSize: 22, 
    color: '#999' 
  },
  logoutButton: { 
    marginTop: 30, 
    backgroundColor: '#fff', 
    padding: 16, 
    borderRadius: 12, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logoutText: { 
    color: '#8c58b1ff', 
    fontWeight: '600',
    fontSize: 16
  },
});

export default SettingScreen;