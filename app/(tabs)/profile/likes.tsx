import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';

// Interface for user data
interface User {
  id: string;
  name: string;
}

// Interface for liked post
interface Post {
  id: string;
  title: string;
  likedBy: string[];
}

// Props for the component
interface LikesScreenProps {
  user: User;
  posts: Post[];
}

const LikesScreen: React.FC<LikesScreenProps> = ({
  user = {
    id: '1',
    name: 'User',
  },
  posts = [],
}) => {
  // Filter posts to show only those liked by the current user
  const likedPosts = posts.filter(post => post.likedBy.includes(user.id));

  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={styles.header}>
          <Link href="../" asChild>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#8c58b1ff" />
            </TouchableOpacity>
          </Link>
          <Text style={styles.headerTitle}>Your Likes</Text>
          <View style={styles.spacer} />
        </View>

        <View style={styles.content}>
          {likedPosts.length > 0 ? (
            likedPosts.map(post => (
              <View key={post.id} style={styles.postItem}>
                <Text style={styles.postTitle}>{post.title}</Text>
                <Text style={styles.likeCount}>
                  {post.likedBy.length} {post.likedBy.length === 1 ? 'like' : 'likes'}
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyMessage}>Posts you've liked will appear here.</Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  spacer: {
    width: 24,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  postItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#444',
    marginBottom: 5,
  },
  likeCount: {
    fontSize: 14,
    color: '#666',
  },
  emptyMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default LikesScreen;