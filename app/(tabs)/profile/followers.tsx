import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Define follower interface
interface Follower {
  id: string;
  username: string;
  profileImage: any;
  isFollowing: boolean;
  isVerified: boolean;
}

// Sample followers data
const followersData: Follower[] = [
  {
    id: 'user_1',
    username: 'virat.kohli',
    profileImage: require('../../../assets/images/rcb_logo.jpg'),
    isFollowing: true,
    isVerified: true,
  },
  {
    id: 'user_2',
    username: 'ms_dhoni',
    profileImage: require('../../../assets/images/rcb_logo.jpg'),
    isFollowing: false,
    isVerified: true,
  },
  {
    id: 'user_3',
    username: 'rohit.sharma',
    profileImage: require('../../../assets/images/rcb_logo.jpg'),
    isFollowing: true,
    isVerified: true,
  },
  {
    id: 'user_4',
    username: 'sachin_rt',
    profileImage: require('../../../assets/images/rcb_logo.jpg'),
    isFollowing: false,
    isVerified: true,
  },
  {
    id: 'user_5',
    username: 'kl_rahul',
    profileImage: require('../../../assets/images/rcb_logo.jpg'),
    isFollowing: true,
    isVerified: false,
  },
];

export default function FollowersScreen() {
  const [followers, setFollowers] = useState<Follower[]>(followersData);
  const router = useRouter();

  const toggleFollow = (id: string) => {
    setFollowers(followers.map(follower => 
      follower.id === id 
        ? { ...follower, isFollowing: !follower.isFollowing } 
        : follower
    ));
  };

  const renderFollowerItem = ({ item }: { item: Follower }) => (
    <View style={styles.followerItem}>
      <View style={styles.userInfo}>
        <Image source={item.profileImage} style={styles.profileImage} />
        <View style={styles.usernameContainer}>
          <Text style={styles.username}>{item.username}</Text>
          {item.isVerified && (
            <Ionicons name="checkmark-circle" size={16} color="#3897f0" style={styles.verifiedIcon} />
          )}
        </View>
      </View>
      <TouchableOpacity
        style={[
          styles.followButton,
          item.isFollowing ? styles.followingButton : styles.notFollowingButton
        ]}
        onPress={() => toggleFollow(item.id)}
      >
        <Text style={styles.followButtonText}>
          {item.isFollowing ? 'Following' : 'Follow'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Followers</Text>
        <View style={{ width: 24 }} /> {/* For alignment */}
      </View>

      <FlatList
        data={followers}
        renderItem={renderFollowerItem}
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
  followerItem: {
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontSize: 16,
    fontWeight: '500',
  },
  verifiedIcon: {
    marginLeft: 4,
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 5,
  },
  followingButton: {
    backgroundColor: '#eaeaea',
  },
  notFollowingButton: {
    backgroundColor: '#8c58b1',
  },
  followButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});