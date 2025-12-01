// screens/GroomingScreen.tsx
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

const packages = [
  {
    id: "basic",
    name: "Basic Bath",
    desc: "Bath, gentle shampoo, quick dry.",
    price: "₱399",
  },
  {
    id: "full",
    name: "Full Groom",
    desc: "Bath, haircut, nail trim, ear cleaning.",
    price: "₱799",
  },
  {
    id: "spa",
    name: "Spa Package",
    desc: "Full groom + paw balm + coat conditioner.",
    price: "₱999",
  },
];

export default function GroomingScreen() {
  const router = useRouter();

  const handleBook = (name: string) => {
    Alert.alert("Grooming Package Selected", `You chose: ${name}`);
  };

  return (
    <ImageBackground
      source={require("../assets/gaurs.jpg")} // adjust to your image path
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Grooming Packages</Text>
          <Text style={styles.subtitle}>
            Choose a package that matches your pet’s needs.
          </Text>

          {packages.map((pkg) => (
            <View key={pkg.id} style={styles.card}>
              <Text style={styles.cardTitle}>{pkg.name}</Text>
              <Text style={styles.cardPrice}>{pkg.price}</Text>
              <Text style={styles.cardDesc}>{pkg.desc}</Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => handleBook(pkg.name)}
              >
                <Text style={styles.buttonText}>Select package</Text>
              </TouchableOpacity>
            </View>
          ))}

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
  container: { flex: 1, padding: 16, backgroundColor: "transparent" },
  title: { fontSize: 22, fontWeight: "800", marginBottom: 4, color: "#2c3e50" },
  subtitle: { fontSize: 13, color: "#7f8c8d", marginBottom: 14 },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTitle: { fontSize: 16, fontWeight: "700", color: "#2c3e50" },
  cardPrice: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4baea0",
    marginTop: 2,
    marginBottom: 6,
  },
  cardDesc: { fontSize: 13, color: "#555", marginBottom: 10 },
  button: {
    backgroundColor: "#4baea0",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 14 },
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
