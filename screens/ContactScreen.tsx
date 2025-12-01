// screens/ContactScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

export default function ContactScreen() {
  const router = useRouter();

  const handleCall = () => {
    Alert.alert("Call Support", "Calling Kennel Unleash Support...");
  };

  const handleEmail = () => {
    Alert.alert("Email", "Opening email composer for Kennel Unleash...");
  };

  const handleVisit = () => {
    Alert.alert("Visit Page", "Opening Kennel Unleash social page...");
  };

  return (
    <ImageBackground
      source={require("../assets/last.jpg")} // adjust path/name to your photo
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Contact Us</Text>

          <View style={styles.card}>
            <Text style={styles.company}>Kennel Unleash</Text>
            <Text style={styles.info}>Your trusted partner in pet care.</Text>
            <Text style={styles.detail}>Email: hello@kennelunleash.app</Text>
            <Text style={styles.detail}>Phone: +63 900 000 0000</Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleCall}>
            <Text style={styles.buttonText}>Call Support</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleEmail}>
            <Text style={styles.secondaryButtonText}>Send Email</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkButton} onPress={handleVisit}>
            <Text style={styles.linkButtonText}>Visit our page →</Text>
          </TouchableOpacity>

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
    backgroundColor: "rgba(244,247,251,0.80)",
  },

  // content
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "transparent",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 16,
    color: "#2c3e50",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  company: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
    color: "#2c3e50",
  },
  info: {
    fontSize: 14,
    color: "#555",
    marginBottom: 10,
  },
  detail: {
    fontSize: 13,
    color: "#7f8c8d",
  },
  button: {
    backgroundColor: "#4baea0",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  secondaryButton: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#4baea0",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  secondaryButtonText: {
    color: "#4baea0",
    fontWeight: "700",
    fontSize: 15,
  },
  linkButton: {
    paddingVertical: 8,
    alignItems: "center",
    marginBottom: 8,
  },
  linkButtonText: {
    color: "#2980b9",
    fontWeight: "600",
    fontSize: 14,
  },
  homeButton: {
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
