import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Define following interface
interface Following {
  id: string;
  username: string;
  profileImage: any;
  isFollowingBack: boolean;
  isVerified: boolean;
}

// Sample following data
const followingData: Following[] = [
  {
    id: 'user_1',
    username: 'rcb',
    profileImage: require('../../../assets/images/rcb_logo.jpg'),
    isFollowingBack: true,
    isVerified: true,
  },
  {
    id: 'user_2',
    username: 'mumbaiindians',
    profileImage: require('../../../assets/images/rcb_logo.jpg'),
    isFollowingBack: false,
    isVerified: true,
  },
  {
    id: 'user_3',
    username: 'csk',
    profileImage: require('../../../assets/images/rcb_logo.jpg'),
    isFollowingBack: true,
    isVerified: true,
  },
  {
    id: 'user_4',
    username: 'kkr',
    profileImage: require('../../../assets/images/rcb_logo.jpg'),
    isFollowingBack: false,
    isVerified: true,
  },
  {
    id: 'user_5',
    username: 'srh',
    profileImage: require('../../../assets/images/rcb_logo.jpg'),
    isFollowingBack: true,
    isVerified: true,
  },
];

export default function FollowingScreen() {
  const [following, setFollowing] = useState<Following[]>(followingData);
  const router = useRouter();

  const unfollowUser = (id: string) => {
    setFollowing(following.filter(user => user.id !== id));
  };

  const renderFollowingItem = ({ item }: { item: Following }) => (
    <View style={styles.followingItem}>
      <View style={styles.userInfo}>
        <Image source={item.profileImage} style={styles.profileImage} />
        <View style={styles.usernameContainer}>
          <Text style={styles.username}>{item.username}</Text>
          {item.isVerified && (
            <Ionicons name="checkmark-circle" size={16} color="#3897f0" style={styles.verifiedIcon} />
          )}
          {item.isFollowingBack && (
            <Text style={styles.followsYouText}>Follows you</Text>
          )}
        </View>
      </View>
      <TouchableOpacity
        style={styles.unfollowButton}
        onPress={() => unfollowUser(item.id)}
      >
        <Text style={styles.unfollowButtonText}>Following</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Following</Text>
        <View style={{ width: 24 }} /> {/* For alignment */}
      </View>

      <FlatList
        data={following}
        renderItem={renderFollowingItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eaeaea',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  listContent: {
    paddingHorizontal: 16,
  },
  followingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  usernameContainer: {
    flexDirection: 'column',
  },
  username: {
    fontSize: 16,
    fontWeight: '500',
  },
  verifiedIcon: {
    marginLeft: 4,
  },
  followsYouText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  unfollowButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 5,
    backgroundColor: '#eaeaea',
  },
  unfollowButtonText: {
    color: '#000',
    fontWeight: '600',
  },
});