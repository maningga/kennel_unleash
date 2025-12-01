// screens/AppointmentScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

export default function AppointmentScreen() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    if (name && date) {
      Alert.alert("Appointment booked", `Appointment booked for ${name} on ${date}.`);
    } else {
      Alert.alert("Missing info", "Please fill in all fields.");
    }
  };

  return (
    <ImageBackground
      source={require("../assets/last.jpg")} // change path/name to your photo
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Book Vet Appointment</Text>

          <TextInput
            placeholder="Your Name"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />
          <TextInput
            placeholder="Preferred Date (e.g. Dec 5, 2025)"
            value={date}
            onChangeText={setDate}
            style={styles.input}
          />

          <Button title="Submit" onPress={handleSubmit} />

          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => router.push("/(tabs)")}
          >
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  // background blend
  background: { flex: 1 },
  backgroundImage: {
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(244,247,251,0.80)", // adjust opacity as you like
  },

  // content
  container: { flex: 1, padding: 16, backgroundColor: "transparent" },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#2c3e50",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
    backgroundColor: "#fff",
  },
  homeButton: {
    marginTop: 16,
    backgroundColor: "#4baea0",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  homeButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
});
