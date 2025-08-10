import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

type AuditLog = {
  id: string;
  action: string;
  admin: string;
  target?: string;
  timestamp: string;
  details?: string;
};

const AdminAuditScreen = () => {
  const auditLogs: AuditLog[] = [
    {
      id: '1',
      action: 'User suspended',
      admin: 'admin1',
      target: 'user123',
      timestamp: '2023-05-15 14:30',
      details: 'Violation of community guidelines',
    },
    {
      id: '2',
      action: 'Content removed',
      admin: 'admin2',
      target: 'post456',
      timestamp: '2023-05-15 12:15',
      details: 'Inappropriate content',
    },
    {
      id: '3',
      action: 'System settings changed',
      admin: 'admin1',
      timestamp: '2023-05-14 09:45',
      details: 'Enabled maintenance mode',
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
        <Text style={styles.headerTitle}>Audit Logs</Text>
        <TouchableOpacity>
          <MaterialIcons name="filter-list" size={24} color="#5e35b1" />
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterButtonText}>Today</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterButtonText}>This Week</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterButtonText}>All Actions</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={auditLogs}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={styles.logItem}>
            <View style={styles.logHeader}>
              <Text style={styles.logAction}>{item.action}</Text>
              <Text style={styles.logTime}>{item.timestamp}</Text>
            </View>
            
            <View style={styles.logMeta}>
              <Text style={styles.logAdmin}>
                <Text style={styles.metaLabel}>By: </Text>
                {item.admin}
              </Text>
              {item.target && (
                <Text style={styles.logTarget}>
                  <Text style={styles.metaLabel}>Target: </Text>
                  {item.target}
                </Text>
              )}
            </View>
            
            {item.details && (
              <Text style={styles.logDetails}>
                <Text style={styles.metaLabel}>Details: </Text>
                {item.details}
              </Text>
            )}
          </View>
        )}
      />

      <TouchableOpacity style={styles.exportButton}>
        <MaterialIcons name="file-download" size={20} color="#5e35b1" />
        <Text style={styles.exportButtonText}>Export Logs</Text>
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
    justifyContent: 'space-between',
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
  filterContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#ede7f6',
    borderRadius: 16,
    marginRight: 8,
  },
  filterButtonText: {
    color: '#5e35b1',
    fontSize: 14,
  },
  logItem: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    elevation: 1,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  logAction: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  logTime: {
    fontSize: 14,
    color: '#9e9e9e',
  },
  logMeta: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  logAdmin: {
    fontSize: 14,
    color: '#616161',
    marginRight: 16,
  },
  logTarget: {
    fontSize: 14,
    color: '#616161',
  },
  logDetails: {
    fontSize: 14,
    color: '#616161',
    fontStyle: 'italic',
  },
  metaLabel: {
    fontWeight: '500',
    color: '#424242',
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 1,
  },
  exportButtonText: {
    color: '#5e35b1',
    fontWeight: '500',
    marginLeft: 8,
  },
});

export default AdminAuditScreen;