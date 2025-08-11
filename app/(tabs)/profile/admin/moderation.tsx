import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

type ReportedContent = {
  id: string;
  type: 'post' | 'comment';
  content: string;
  reportedBy: string;
  reason: string;
  status: 'pending' | 'reviewed' | 'removed';
  timestamp: string;
};

const AdminModerationScreen = () => {
  const [reportedItems, setReportedItems] = useState<ReportedContent[]>([
    {
      id: '1',
      type: 'post',
      content: 'Inappropriate content',
      reportedBy: 'user1',
      reason: 'Harassment',
      status: 'pending',
      timestamp: '2 hours ago',
    },
    {
      id: '2',
      type: 'comment',
      content: 'Spam comment',
      reportedBy: 'user2',
      reason: 'Spam',
      status: 'pending',
      timestamp: '1 day ago',
    },
  ]);

  const handleAction = (id: string, action: 'approve' | 'remove') => {
    setReportedItems(reportedItems.map(item => 
      item.id === id 
        ? { ...item, status: action === 'approve' ? 'reviewed' : 'removed' } 
        : item
    ));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Link href="../" asChild>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#5e35b1" />
          </TouchableOpacity>
        </Link>
        <Text style={styles.headerTitle}>Content Moderation</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{reportedItems.length}</Text>
          <Text style={styles.statLabel}>Total Reports</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {reportedItems.filter(i => i.status === 'pending').length}
          </Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
      </View>

      <FlatList
        data={reportedItems.filter(i => i.status === 'pending')}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={styles.reportCard}>
            <View style={styles.reportHeader}>
              <Text style={styles.reportType}>{item.type.toUpperCase()}</Text>
              <Text style={styles.reportTime}>{item.timestamp}</Text>
            </View>
            
            <Text style={styles.reportContent}>{item.content}</Text>
            
            <View style={styles.reportMeta}>
              <Text style={styles.reportReason}>
                <Text style={styles.metaLabel}>Reason: </Text>
                {item.reason}
              </Text>
              <Text style={styles.reportBy}>
                <Text style={styles.metaLabel}>Reported by: </Text>
                {item.reportedBy}
              </Text>
            </View>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.approveButton]}
                onPress={() => handleAction(item.id, 'approve')}
              >
                <Text style={styles.actionButtonText}>Approve</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionButton, styles.removeButton]}
                onPress={() => handleAction(item.id, 'remove')}
              >
                <Text style={styles.actionButtonText}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    margin: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5e35b1',
  },
  statLabel: {
    fontSize: 14,
    color: '#757575',
  },
  reportCard: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 8,
    elevation: 1,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reportType: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#5e35b1',
    textTransform: 'uppercase',
  },
  reportTime: {
    fontSize: 12,
    color: '#9e9e9e',
  },
  reportContent: {
    fontSize: 16,
    marginBottom: 12,
    lineHeight: 22,
  },
  reportMeta: {
    marginBottom: 16,
  },
  reportReason: {
    fontSize: 14,
    color: '#616161',
    marginBottom: 4,
  },
  reportBy: {
    fontSize: 14,
    color: '#616161',
  },
  metaLabel: {
    fontWeight: '500',
    color: '#424242',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
  approveButton: {
    backgroundColor: '#e8f5e9',
  },
  removeButton: {
    backgroundColor: '#ffebee',
  },
  actionButtonText: {
    fontWeight: '500',
    fontSize: 14,
  },
});

export default AdminModerationScreen;