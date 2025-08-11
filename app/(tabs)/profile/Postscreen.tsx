import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { ResizeMode, Video } from 'expo-av';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import React, { useRef, useState } from 'react';
import { Alert, Dimensions, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: screenWidth } = Dimensions.get('window');



const PostScreen = () => {
  const [caption, setCaption] = useState('');
  const [mediaUri, setMediaUri] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);
  const [cameraVisible, setCameraVisible] = useState(false);
  const [cameraType, setCameraType] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [hasGalleryPermission, setHasGalleryPermission] = useState<boolean | null>(null);
  const navigation = useNavigation();

  const handleFlipCamera = () => {
    setCameraType((prevType) => (prevType === 'back' ? 'front' : 'back'));
  }
  
  // Use useRef with proper typing for camera reference
  const cameraRef = useRef<CameraView | null>(null);

  // Request gallery permissions
  React.useEffect(() => {
    (async () => {
      const galleryStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
      setHasGalleryPermission(galleryStatus.status === 'granted');
    })();
  }, []);

  const takePhoto = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 1, // High quality
        });
        setMediaUri(photo.uri);
        setMediaType('image');
        setCameraVisible(false);
      } catch (error) {
        console.error('Error taking picture:', error);
        Alert.alert('Error', 'Failed to take picture');
      }
    }
  };

  const pickMedia = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images", "videos"],
        allowsEditing: false, // Disable editing to preserve video format
        quality: 1, // High quality for images
        // Remove videoQuality - not supported in current version
        videoMaxDuration: 60, // Allow up to 60 seconds
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedMedia = result.assets[0];
        
        // More robust media type detection
        let detectedType: 'image' | 'video' = 'image';
        
        if (selectedMedia.type === 'video') {
          detectedType = 'video';
        } else if (selectedMedia.uri) {
          // Additional check based on file extension
          const fileExtension = selectedMedia.uri.split('.').pop()?.toLowerCase();
          if (fileExtension && ['mp4', 'mov', 'avi', 'mkv', 'm4v', '3gp', 'webm'].includes(fileExtension)) {
            detectedType = 'video';
          }
        }
        
        setMediaUri(selectedMedia.uri);
        setMediaType(detectedType);
        
        console.log(`Selected ${detectedType}:`, selectedMedia.uri);
        console.log('Media details:', selectedMedia);
      }
    } catch (error) {
      console.error('Error picking media:', error);
      Alert.alert('Error', 'Failed to pick media from gallery');
    }
  };

  const handlePost = () => {
    if (!mediaUri) {
      Alert.alert('Please select a photo or video first');
      return;
    }
    console.log('Posting:', { mediaUri, mediaType, caption });
    Alert.alert('Post created successfully!');
    navigation.goBack();
  };

  const renderMedia = () => {
    if (!mediaUri) return null;

    if (mediaType === 'image') {
      return (
        <Image 
          source={{ uri: mediaUri }} 
          style={styles.postMedia}
          resizeMode="cover"
        />
      );
    } else if (mediaType === 'video') {
      return (
        <View style={styles.videoContainer}>
          <Video
            source={{ uri: mediaUri }}
            style={styles.postMedia}
            useNativeControls={true}
            resizeMode={ResizeMode.CONTAIN}
            shouldPlay={false}
            isLooping={true}
            onError={(error : any) => {
              console.error('Video error:', error);
              Alert.alert('Error', 'Failed to load video');
            }}
            onLoad={(status : any) => {
              console.log('Video loaded successfully:', status);
            }}
          />
          <View style={styles.videoIndicator}>
            <Ionicons name="play-circle" size={24} color="white" />
            <Text style={styles.videoText}>Video</Text>
          </View>
        </View>
      );
    }

    return null;
  };

  // Handle camera permissions
  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center' }}>We need your permission to show the camera</Text>
        <TouchableOpacity onPress={requestPermission}>
          <Text>Grant permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (hasGalleryPermission === null) {
    return <View />;
  }

  if (hasGalleryPermission === false) {
    return <Text>No access to gallery</Text>;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Post</Text>
        <TouchableOpacity onPress={handlePost}>
          <Text style={styles.shareText}>Share</Text>
        </TouchableOpacity>
      </View>

      {cameraVisible ? (
        <View style={styles.cameraContainer}>
          <CameraView
            style={styles.camera} 
            facing={cameraType}
            ref={cameraRef}
          />
          <TouchableOpacity style={styles.captureButton} onPress={takePhoto}>
            <View style={styles.captureButtonInner} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.closeCameraButton} 
            onPress={() => setCameraVisible(false)}
          >
            <Ionicons name="close" size={30} color="white" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.flipCameraButton} 
            onPress={handleFlipCamera}
          >
            <Ionicons name="camera-reverse" size={28} color="white" />
          </TouchableOpacity> 
        </View>
      ) : (
        <>
          {mediaUri ? (
            <>
              {renderMedia()}
              <View style={styles.captionContainer}>
                <TextInput
                  placeholder="Write a caption..."
                  style={styles.captionInput}
                  multiline
                  value={caption}
                  onChangeText={setCaption}
                />
              </View>
            </>
          ) : (
            <View style={styles.uploadOptions}>
              <TouchableOpacity style={styles.optionButton} onPress={() => setCameraVisible(true)}>
                <MaterialIcons name="photo-camera" size={50} color="black" />
                <Text style={styles.optionText}>Camera</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.optionButton} onPress={pickMedia}>
                <MaterialIcons name="photo-library" size={50} color="black" />
                <Text style={styles.optionText}>Gallery</Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  shareText: {
    color: '#0095f6',
    fontWeight: 'bold',
  },
  cameraContainer: {
    flex: 1,
    height: 500,
    position: 'relative',
  },
  camera: {
    flex: 1,
  },
  captureButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: 'black',
  },
  closeCameraButton: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  flipCameraButton: {
    position: 'absolute',
    bottom: 50,
    right: 40,
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 25,
    padding: 8,
  },
  postMedia: {
    width: screenWidth,
    height: screenWidth, // Square aspect ratio
  },
  videoContainer: {
    position: 'relative',
    width: screenWidth,
    height: screenWidth,
  },
  videoIndicator: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  videoText: {
    color: 'white',
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '500',
  },
  captionContainer: {
    padding: 15,
  },
  captionInput: {
    fontSize: 16,
    minHeight: 40,
  },
  uploadOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 100,
  },
  optionButton: {
    alignItems: 'center',
  },
  debugInfo: {
    padding: 10,
    backgroundColor: '#f0f0f0',
  },
  debugText: {
    fontSize: 10,
    color: '#666',
  },
  optionText: {
    marginTop: 10,
    fontSize: 16,
  },
});

export default PostScreen;