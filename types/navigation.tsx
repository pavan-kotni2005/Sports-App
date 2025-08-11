export type RootStackParamList = {
  Home: undefined;
  Profile: undefined;
  Likes: undefined;
  Saved: undefined;
  Settings: undefined;
  Messages: undefined;
  Stores: undefined;
  Tournaments: undefined;
  CreatePost: undefined;
};

export type ScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
  goBack: () => void;
};