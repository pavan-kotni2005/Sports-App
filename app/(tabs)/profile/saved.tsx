import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Interface definitions
interface User {
  id: string;
  name: string;
  isAdmin: boolean;
  savedPosts: string[]; // Array of post IDs
}

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  isPublic: boolean;
}

interface Collection {
  id: string;
  name: string;
  posts: string[]; // Array of post IDs
  owner: string; // User ID
}

interface SavedScreenProps {
  currentUser: User;
  allUsers?: User[];
  allPosts?: Post[];
  allCollections?: Collection[];
}

const SavedScreen: React.FC<SavedScreenProps> = ({
  currentUser,
  allUsers = [],
  allPosts = [],
  allCollections = []
}) => {
  // Get saved posts for current user
  const savedPosts = allPosts.filter(post => 
    currentUser.savedPosts.includes(post.id)
  );

  // Get collections owned by current user
  const userCollections = allCollections.filter(
    collection => collection.owner === currentUser.id
  );

  // Admin view - get all saved posts across all users
  const allSavedPosts = currentUser.isAdmin
    ? allPosts.filter(post => 
        allUsers.some(user => user.savedPosts.includes(post.id))
      )
    : [];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Link href="../" asChild>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#8c58b1ff" />
            </TouchableOpacity>
          </Link>
          <Text style={styles.title}>
            {currentUser.isAdmin ? 'All Saved Content (Admin)' : 'Saved'}
          </Text>
          <View style={styles.spacer} />
        </View>

        <View style={styles.content}>
          {currentUser.isAdmin ? (
            // ADMIN VIEW
            <>
              <Text style={styles.sectionTitle}>All Saved Posts Across Users</Text>
              {allSavedPosts.length > 0 ? (
                <FlatList
                  data={allSavedPosts}
                  scrollEnabled={false}
                  renderItem={({ item }) => (
                    <View style={styles.itemContainer}>
                      <Text style={styles.itemTitle}>{item.title}</Text>
                      <Text style={styles.itemSubtitle}>
                        Saved by: {allUsers.filter(user => 
                          user.savedPosts.includes(item.id)
                        ).length} users
                      </Text>
                    </View>
                  )}
                  keyExtractor={item => item.id}
                />
              ) : (
                <Text>No saved posts found across users.</Text>
              )}
            </>
          ) : (
            // USER VIEW
            <>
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
                <Text>You haven't saved any posts yet.</Text>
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
                        {item.posts.length} posts
                      </Text>
                    </View>
                  )}
                  keyExtractor={item => item.id}
                />
              ) : (
                <Text>You haven't created any collections yet.</Text>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles with TypeScript interface
interface Styles {
  container: object;
  header: object;
  backButton: object;
  title: object;
  spacer: object;
  content: object;
  sectionTitle: object;
  itemContainer: object;
  itemTitle: object;
  itemSubtitle: object;
}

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
});



export default SavedScreen;