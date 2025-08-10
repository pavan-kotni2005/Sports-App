// app/data/users.tsx
import { require } from 'expo';

// First, create image references (adjust paths as needed)
const images = {
  cskLogo: require('../../assets/images/csk_logo.jpg'),
  miLogo: require('../../assets/images/mi_logo.png'),
  rcbLogo: require('../../assets/images/rcb_logo.jpg'),
  // Add more images as needed
};

// Define the User type
export type User = {
  username: string;
  fullName: string;
  profileImage: any;
  bio?: string;
  posts: any[];
  followers: string[];
  following: string[];
  isFollowing: boolean;
  hasVideos: boolean;
};

// User database
export const usersDatabase: Record<string, User> = {
  'csk_fan': {
    username: 'csk_fan',
    fullName: 'CSK Super Fan',
    profileImage: images.cskLogo,
    bio: 'Die-hard Chennai Super Kings supporter 💛',
    posts: [images.cskLogo, images.cskLogo, images.cskLogo],
    followers: ['mi_lover', 'rcb_forever'],
    following: ['mi_lover'],
    isFollowing: false,
    hasVideos: true,
  },
  'mi_lover': {
    username: 'mi_lover',
    fullName: 'Mumbai Indians Fan',
    profileImage: images.miLogo,
    bio: 'Mumbai Indians till I die 💙',
    posts: [images.miLogo, images.miLogo],
    followers: ['csk_fan'],
    following: ['csk_fan', 'rcb_forever'],
    isFollowing: true,
    hasVideos: false,
  },
  'rcb_forever': {
    username: 'rcb_forever',
    fullName: 'RCB Loyalist',
    profileImage: images.rcbLogo,
    bio: 'Ee sala cup namde! ❤️🖤',
    posts: [images.rcbLogo, images.rcbLogo, images.rcbLogo, images.rcbLogo],
    followers: ['csk_fan'],
    following: ['mi_lover'],
    isFollowing: false,
    hasVideos: true,
  },
};

// Helper function to get user by username
export const getUser = (username: string): User => {
  return usersDatabase[username] || usersDatabase['csk_fan'];
};

// Get all users (for lists)
export const getAllUsers = (): User[] => {
  return Object.values(usersDatabase);
};