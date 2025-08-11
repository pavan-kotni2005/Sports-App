import { Ionicons } from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Text, TouchableOpacity, Modal, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';

// Define user interface
interface User {
  id: string;
  username: string;
  profileImage: any; // Can be require() or URL
  postsCount: number;
  followersCount: number;
  followingCount: number;
  posts: any[]; // Array of post
  hasVideos: boolean;
  role: 'user' | 'admin';
}

// Example user data - in a real app, this would come from props or API
const currentUser: User = {
  id: 'user_123',
  username: 'sai_prasanth1234',
  profileImage: require('../../../assets/images/rcb_logo.jpg'),
  postsCount: 5,
  followersCount: 142,
  followingCount: 155,
  posts: Array(5).fill(require('../../../assets/images/rcb_logo.jpg')),
  hasVideos: false,
  role: 'user',
};

export default function ProfileScreen() {
  const [isImageModalVisible, setIsImageModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'posts' | 'videos'>('posts');
  const router = useRouter();

  // Use the currentUser object for all data
  const {
    username,
    profileImage,
    postsCount,
    followersCount,
    followingCount,
    posts,
    hasVideos,
    role,
  } = currentUser;

  // Define a custom color for consistency
  const iconColor = '#8c58b1ff'; // Lavender

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.usernameText}>{username}</Text>

        <TouchableOpacity 
          onPress={() => {
            if (role === 'admin') {
              router.push('/(tabs)/profile/admin/adminsettings' as any);
            } else {
              router.push('/(tabs)/profile/SettingScreen' as any);
            }
          }}
        >
          <Ionicons name="settings" size={24} color={iconColor} />
        </TouchableOpacity>
      </View>

      {/* Profile Info Section */}
      <View style={styles.profileInfoContainer}>
        <TouchableOpacity onPress={() => setIsImageModalVisible(true)}>
          <Image
            source={profileImage}
            style={styles.profileImage}
          />
        </TouchableOpacity>

        <View style={styles.statsContainer}>
          <TouchableOpacity style={styles.statItem}>
            <Text style={styles.statNumber}>{postsCount}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.statItem}
            onPress={() => router.push('/(tabs)/profile/followers' as any)}
          >
            <Text style={styles.statNumber}>{followersCount}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.statItem}
            onPress={() => router.push('/(tabs)/profile/following' as any)}
          >
            <Text style={styles.statNumber}>{followingCount}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtonsContainer}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.editProfileButton]}
          onPress={() => router.push('/(tabs)/profile/edit-profile' as any)}
        >
          <Text style={styles.actionButtonText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, styles.addPostButton]}
          onPress={() => router.push('/(tabs)/profile/Postscreen' as any)}
        >
          <Text style={styles.actionButtonText}>Add Post</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'posts' && styles.activeTab]}
          onPress={() => setActiveTab('posts')}
        >
          <Ionicons
            name="grid"
            size={24}
            color={activeTab === 'posts' ? iconColor : '#6B7280'}
          />
          <Text style={[styles.tabText, activeTab === 'posts' && styles.activeTabText]}>
            Posts
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'videos' && styles.activeTab]}
          onPress={() => setActiveTab('videos')}
        >
          <Ionicons
            name="film"
            size={24}
            color={activeTab === 'videos' ? iconColor : '#6B7280'}
          />
          <Text style={[styles.tabText, activeTab === 'videos' && styles.activeTabText]}>
            Videos
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content Display */}
      {activeTab === 'posts' ? (
        <View style={styles.postsContainer}>
          {posts.map((post, index) => (
            <Image
              key={index}
              source={post}
              style={styles.postImage}
              resizeMode="cover"
            />
          ))}
        </View>
      ) : (
        <View style={styles.videosContainer}>
          {hasVideos ? (
            <Text style={styles.noContentText}>Videos would appear here</Text>
          ) : (
            <>
              <Ionicons name="videocam-off-outline" size={50} color="#6B7280" />
              <Text style={styles.noContentText}>No Videos Found</Text>
            </>
          )}
        </View>
      )}

      {/* Image Modal */}
      <Modal
        visible={isImageModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsImageModalVisible(false)}
      >
        <BlurView 
          intensity={90} 
          style={StyleSheet.absoluteFill}
          tint="dark"
        >
          <TouchableOpacity 
            style={styles.modalBackground}
            activeOpacity={1}
            onPress={() => setIsImageModalVisible(false)}
          >
            <Image
              source={profileImage}
              style={styles.fullSizeImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </BlurView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  usernameText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flex: 1,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 18,
  },
  statLabel: {
    color: '#6B7280',
    fontSize: 14,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  editProfileButton: {
    backgroundColor: '#8c58b1',
    marginRight: 8,
  },
  addPostButton: {
    backgroundColor: '#8c58b1',
    borderWidth: 1,
    borderColor: '#8c58b1',
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: 32,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  tabItem: {
    alignItems: 'center',
    width: '50%',
    paddingVertical: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#8c58b1',
  },
  tabText: {
    fontSize: 12,
    marginTop: 4,
    color: '#6B7280',
  },
  activeTabText: {
    color: '#8c58b1',
  },
  postsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  postImage: {
    width: '32%',
    height: 128,
    marginBottom: 4,
    borderRadius: 4,
  },
  videosContainer: {
    marginTop: 48,
    alignItems: 'center',
  },
  noContentText: {
    color: '#6B7280',
    marginTop: 8,
    fontSize: 16,
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  fullSizeImage: {
    width: '90%',
    height: '80%',
    borderRadius: 10,
  },
});