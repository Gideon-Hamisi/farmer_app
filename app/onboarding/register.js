import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { supabase } from "../../services/supabase"; // <-- FIXED PATH

export default function RegisterFarmer() {
  const [photo, setPhoto] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [name, setName] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [farmSize, setFarmSize] = useState("");
  const [crops, setCrops] = useState("");
  const [location, setLocation] = useState(null);

  // 📸 Pick Image
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  // 📍 Get GPS Location
  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      return Alert.alert("Permission denied", "Allow location access.");
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });
  };

  // 📤 Upload image to Supabase Storage
  const uploadPhoto = async () => {
    if (!photo) return null;

    setUploading(true);

    const fileName = `farmer_${Date.now()}.jpg`;
    const img = await fetch(photo);
    const bytes = await img.blob();

    const { data, error } = await supabase.storage
      .from("farmer_photos")
      .upload(fileName, bytes, {
        contentType: "image/jpeg",
      });

    setUploading(false);

    if (error) {
      console.log("Upload error:", error);
      Alert.alert("Upload failed", "Could not upload farmer photo");
      return null;
    }

    // Generate public URL
    const publicUrl = supabase.storage
      .from("farmer_photos")
      .getPublicUrl(fileName).data.publicUrl;

    return publicUrl;
  };

  // 🚀 Insert farmer record
  const registerFarmer = async () => {
    if (!name || !idNumber || !farmSize || !crops || !location) {
      return Alert.alert("Missing Information", "Please fill all required fields.");
    }

    let photoUrl = null;
    if (photo) {
      photoUrl = await uploadPhoto();
    }

    const { data, error } = await supabase
      .from("farmers")
      .insert([
        {
          name,
          id_number: idNumber,
          farm_size: farmSize,
          crops,
          photo_url: photoUrl,
          latitude: location.latitude,
          longitude: location.longitude,
        },
      ])
      .select();

    if (error) {
      console.log("INSERT ERROR:", error);
      return Alert.alert("Error", "Farmer registration failed.");
    }

    console.log("INSERT SUCCESS:", data);
    Alert.alert("Success", "Farmer registered successfully!");

    // Reset fields
    setName("");
    setIdNumber("");
    setFarmSize("");
    setCrops("");
    setPhoto(null);
    setLocation(null);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Register Farmer</Text>

      {/* Farmer Photo */}
      <TouchableOpacity style={styles.photoContainer} onPress={pickImage}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.photo} />
        ) : (
          <Text style={{ color: "#666" }}>Tap to upload photo</Text>
        )}
      </TouchableOpacity>

      {/* Inputs */}
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="National ID Number"
        keyboardType="numeric"
        value={idNumber}
        onChangeText={setIdNumber}
      />

      <TextInput
        style={styles.input}
        placeholder="Farm Size (acres)"
        keyboardType="numeric"
        value={farmSize}
        onChangeText={setFarmSize}
      />

      <TextInput
        style={styles.input}
        placeholder="Main Crops (e.g. Maize, Beans)"
        value={crops}
        onChangeText={setCrops}
      />

      {/* Location */}
      <TouchableOpacity style={styles.locationBtn} onPress={getLocation}>
        <Text style={styles.locationText}>
          {location
            ? `📍 ${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`
            : "Capture GPS Location"}
        </Text>
      </TouchableOpacity>

      {/* Submit */}
      <TouchableOpacity style={styles.submitBtn} onPress={registerFarmer}>
        <Text style={styles.submitText}>
          {uploading ? "Uploading..." : "Register Farmer"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  photoContainer: {
    width: "100%",
    height: 180,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "#f5f5f5",
  },
  photo: { width: "100%", height: "100%", borderRadius: 10 },
  locationBtn: {
    backgroundColor: "#e8f5e9",
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
  },
  locationText: { fontSize: 16, color: "#2b8a3e" },
  submitBtn: {
    backgroundColor: "#2b8a3e",
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 40,
  },
  submitText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
  },
});
