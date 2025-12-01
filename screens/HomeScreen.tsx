// screens/HomeScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const [petsAdopted, setPetsAdopted] = useState(12);
  const router = useRouter();

  const handleAdoptOne = () => setPetsAdopted((prev) => prev + 1);
  const handleUndo = () => setPetsAdopted((prev) => (prev > 0 ? prev - 1 : 0));

  return (
    <ImageBackground
      source={require("../assets/home-bg.jpg")} // <-- your photo
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      {/* semi‑transparent overlay so text is readable */}
      <View style={styles.overlay}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          <View style={styles.header}>
            <Text style={styles.appName}>Kennel Unleash</Text>
            <Text style={styles.tagline}>All Paws, One Love</Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>Pets Adopted</Text>
            <Text style={styles.metricValue}>{petsAdopted}</Text>
            <View style={styles.metricButtonsRow}>
              <TouchableOpacity
                style={styles.metricButton}
                onPress={handleAdoptOne}
              >
                <Text style={styles.metricButtonText}>+1 Adopted</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.metricButtonOutline}
                onPress={handleUndo}
              >
                <Text style={styles.metricButtonOutlineText}>Undo</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickRow}>
            <TouchableOpacity
              style={styles.quickCard}
              onPress={() => router.push("/(tabs)/shop")}
            >
              <Text style={styles.quickTitle}>Shop</Text>
              <Text style={styles.quickDesc}>Food, toys, and more</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickCard}
              onPress={() => router.push("/(tabs)/services")}
            >
              <Text style={styles.quickTitle}>Services</Text>
              <Text style={styles.quickDesc}>Vet, grooming, and care</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.quickRow}>
            <TouchableOpacity
              style={styles.quickCard}
              onPress={() => router.push("/(tabs)/breeds")}
            >
              <Text style={styles.quickTitle}>Breeds</Text>
              <Text style={styles.quickDesc}>Know your favorite breeds</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickCard}
              onPress={() => router.push("/(tabs)/contact")}
            >
              <Text style={styles.quickTitle}>Contact</Text>
              <Text style={styles.quickDesc}>Reach our support</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>About this app</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              This is our Home Screen for Kennel Unleash. You can see the app
              name and tagline — All Paws, One Love. From here, we have quick
              buttons going to Shop, Services, and Breeds so users can easily
              navigate.
            </Text>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  // new background + overlay
  background: {
    flex: 1,
  },
  backgroundImage: {
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(244,247,251,0.80)", // adjust opacity to blend more/less
  },

  // your existing styles (unchanged)
  container: { flex: 1, backgroundColor: "transparent" },
  header: {
    paddingTop: 48,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: "#4baea0",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  appName: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
  },
  tagline: {
    fontSize: 14,
    color: "#eafaf7",
    marginTop: 4,
  },
  metricCard: {
    marginTop: 16,
    marginHorizontal: 20,
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  metricLabel: {
    fontSize: 14,
    color: "#7f8c8d",
  },
  metricValue: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2c3e50",
    marginVertical: 8,
  },
  metricButtonsRow: {
    flexDirection: "row",
    gap: 12,
  },
  metricButton: {
    flex: 1,
    backgroundColor: "#4baea0",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  metricButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  metricButtonOutline: {
    flex: 1,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#4baea0",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  metricButtonOutlineText: {
    color: "#4baea0",
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2c3e50",
    marginTop: 24,
    marginHorizontal: 20,
    marginBottom: 8,
  },
  quickRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginBottom: 12,
  },
  quickCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    marginRight: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  quickTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#34495e",
    marginBottom: 4,
  },
  quickDesc: {
    fontSize: 12,
    color: "#7f8c8d",
  },
  infoCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 14,
    borderRadius: 12,
  },
  infoText: {
    fontSize: 14,
    color: "#555",
  },
});
