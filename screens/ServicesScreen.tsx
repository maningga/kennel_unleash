// screens/ServicesScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

export default function ServicesScreen() {
  const router = useRouter();

  const goToAppointment = () => {
    router.push({ pathname: "/appointment" });
  };

  const goToGrooming = () => {
    router.push({ pathname: "/grooming" });
  };

  const goToAdopt = () => {
    router.push({ pathname: "/adopt" });
  };

  return (
    <ImageBackground
      source={require("../assets/gaurs.jpg")} // adjust path/name to your photo
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Pet Services</Text>
          <Text style={styles.subtitle}>
            Book care for your pets in just a few taps.
          </Text>

          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#e8f6ff" }]}
            onPress={goToAppointment}
            activeOpacity={0.9}
          >
            <Text style={styles.cardEmoji}>📅</Text>
            <Text style={styles.cardTitle}>Vet Appointment</Text>
            <Text style={styles.cardDesc}>
              Schedule a check-up or follow-up visit with our partner vets.
            </Text>
            <Text style={styles.cardCta}>Book now →</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#e8fff6" }]}
            onPress={goToGrooming}
            activeOpacity={0.9}
          >
            <Text style={styles.cardEmoji}>✂️</Text>
            <Text style={styles.cardTitle}>Grooming Services</Text>
            <Text style={styles.cardDesc}>
              Home or in-shop grooming packages for all coat types.
            </Text>
            <Text style={styles.cardCta}>View packages →</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#fff6e8" }]}
            onPress={goToAdopt}
            activeOpacity={0.9}
          >
            <Text style={styles.cardEmoji}>🐶</Text>
            <Text style={styles.cardTitle}>Adopt a Pet</Text>
            <Text style={styles.cardDesc}>
              Meet loving pets looking for their forever homes.
            </Text>
            <Text style={styles.cardCta}>See adoptables →</Text>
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
    resizeMode: "cover", // fills the screen
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(244,247,251,0.80)", // adjust opacity to see more/less of the photo
  },

  // existing UI
  container: { flex: 1, padding: 20, backgroundColor: "transparent" },
  title: { fontSize: 22, fontWeight: "800", color: "#2c3e50" },
  subtitle: {
    fontSize: 14,
    color: "#7f8c8d",
    marginTop: 4,
    marginBottom: 16,
  },
  card: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardEmoji: {
    fontSize: 26,
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2c3e50",
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 13,
    color: "#555",
    marginBottom: 8,
  },
  cardCta: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2980b9",
  },
  homeButton: {
    marginTop: 8,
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
