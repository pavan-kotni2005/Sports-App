import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Interface definitions
interface User {
  id: string;
  name: string;
  savedPosts: string[]; // Array of post IDs
}

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
}

interface Collection {
  id: string;
  name: string;
  posts: string[]; // Array of post IDs
  owner: string; // User ID
}

interface SavedScreenProps {
  currentUser: User;
  allPosts?: Post[];
  allCollections?: Collection[];
}

const SavedScreen: React.FC<SavedScreenProps> = ({
  currentUser,
  allPosts = [],
  allCollections = []
}) => {
  if (!currentUser) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ padding: 20, color: 'red' }}>
          Error: No user data found.
        </Text>
      </SafeAreaView>
    );
  }

  // Get saved posts for current user
  const savedPosts = allPosts.filter(post => 
    currentUser.savedPosts.includes(post.id)
  );

  // Get collections owned by current user
  const userCollections = allCollections.filter(
    collection => collection.owner === currentUser.id
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Link href="../" asChild>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#8c58b1ff" />
            </TouchableOpacity>
          </Link>
          <Text style={styles.title}>Saved</Text>
          <View style={styles.spacer} />
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Your Saved Posts</Text>
          {savedPosts.length > 0 ? (
            <FlatList
              data={savedPosts}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View style={styles.itemContainer}>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  <Text style={styles.itemSubtitle}>By: {item.author}</Text>
                </View>
              )}
              keyExtractor={item => item.id}
            />
          ) : (
            <Text style={styles.emptyText}>You haven't saved any posts yet.</Text>
          )}

          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Your Collections</Text>
          {userCollections.length > 0 ? (
            <FlatList
              data={userCollections}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View style={styles.itemContainer}>
                  <Text style={styles.itemTitle}>{item.name}</Text>
                  <Text style={styles.itemSubtitle}>
                    {item.posts.length} {item.posts.length === 1 ? 'post' : 'posts'}
                  </Text>
                </View>
              )}
              keyExtractor={item => item.id}
            />
          ) : (
            <Text style={styles.emptyText}>You haven't created any collections yet.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    position: 'absolute',
    left: 16,
  },
  title: {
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  itemContainer: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  itemSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  emptyText: {
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 15,
  },
});

export default SavedScreen;