import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';

export default function CameraScreen() {
  const device = useCameraDevice('back');
  const [hasPermission, setHasPermission] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkPermission = async () => {
      const status = await Camera.getCameraPermissionStatus();

      // 'granted' check karein (v3/v4 ke liye)
      if (status === 'granted') {
        setHasPermission(true);
      } else {
        const newStatus = await Camera.requestCameraPermission();
        setHasPermission(newStatus === 'granted');
      }
      setLoading(false);
    };

    checkPermission();
  }, []);

  // 1. Loading State
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Permissions check ho rahi hain...</Text>
      </View>
    );
  }

  // 2. No Permission State
  if (!hasPermission) {
    return (
      <View style={styles.center}>
        <Text style={{ textAlign: 'center' }}>
          Camera access nahi mila. Settings mein ja kar allow karein.
        </Text>
      </View>
    );
  }

  // 3. No Device State
  if (!device) {
    return (
      <View style={styles.center}>
        <Text>Aapke phone mein 'back' camera nahi mila.</Text>
      </View>
    );
  }

  // 4. Camera View
  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        photo={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});
