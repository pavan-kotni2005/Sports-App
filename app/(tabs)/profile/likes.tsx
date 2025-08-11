import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';

// Interface for user data
interface User {
  id: string;
  name: string;
  isAdmin: boolean;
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
    isAdmin: false,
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
          <Text style={styles.headerTitle}>
            {user.isAdmin ? 'All Likes (Admin)' : 'Your Likes'}
          </Text>
          <View style={styles.spacer} />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>
            {user.isAdmin ? 'All User Likes' : 'Your Likes'}
          </Text>
          
          {user.isAdmin ? (
            // Admin view - shows all likes across all posts
            posts.length > 0 ? (
              posts.map(post => (
                <View key={post.id} style={styles.postItem}>
                  <Text style={styles.postTitle}>{post.title}</Text>
                  <Text>Likes: {post.likedBy.length}</Text>
                </View>
              ))
            ) : (
              <Text>No posts available.</Text>
            )
          ) : (
            // Regular user view - shows only their liked posts
            likedPosts.length > 0 ? (
              likedPosts.map(post => (
                <View key={post.id} style={styles.postItem}>
                  <Text style={styles.postTitle}>{post.title}</Text>
                </View>
              ))
            ) : (
              <Text>Posts you've liked will appear here.</Text>
            )
          )}
        </View>
      </View>
    </ScrollView>
  );
};

// Styles with TypeScript interface
interface Styles {
  container: object;
  header: object;
  backButton: object;
  headerTitle: object;
  spacer: object;
  content: object;
  title: object;
  postItem: object;
  postTitle: object;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  postItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    width: '100%',
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#444',
  },
});

export default LikesScreen;