// app/(tabs)/profile/components/UserCard.tsx
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

interface UserCardProps {
  user: {
    id: string;
    username: string;
    profileImage: any;
    bio?: string;
    isFollowing?: boolean;
  };
  onPress?: () => void;
}

export default function UserCard({ user, onPress }: UserCardProps) {
  return (
    <Link href={`/(tabs)/profile?username=${user.username}`} asChild>
      <TouchableOpacity style={styles.container} onPress={onPress}>
        <Image source={user.profileImage} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.username}>{user.username}</Text>
          {user.bio && <Text style={styles.bio}>{user.bio}</Text>}
        </View>
        <TouchableOpacity 
          style={[styles.button, user.isFollowing && styles.unfollowButton]}
          onPress={(e) => {
            e.stopPropagation();
            onPress?.();
          }}
        >
          <Text style={[styles.buttonText, user.isFollowing && styles.unfollowButtonText]}>
            {user.isFollowing ? 'Following' : 'Follow'}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 12,
    backgroundColor: '#fff'
  },
  image: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  info: { flex: 1 },
  username: { fontWeight: '600', fontSize: 16 },
  bio: { color: '#666', fontSize: 14 },
  button: {
    backgroundColor: '#8c58b1',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  unfollowButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#8c58b1',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600'
  },
  unfollowButtonText: {
    color: '#8c58b1'
  }
});