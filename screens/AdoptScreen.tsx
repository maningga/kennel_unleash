// screens/AdoptScreen.tsx
import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

const adoptables = [
  {
    id: "1",
    name: "Buddy",
    age: "2 years",
    desc: "Friendly Labrador mix, loves kids and walks.",
  },
  {
    id: "2",
    name: "Luna",
    age: "1 year",
    desc: "Playful Shih Tzu, good with other pets.",
  },
  {
    id: "3",
    name: "Max",
    age: "3 years",
    desc: "Calm German Shepherd, great guard dog.",
  },
];

export default function AdoptScreen() {
  const router = useRouter();

  const handleInquire = (pet: { name: string }) => {
    Alert.alert("Inquiry sent", `Inquiry sent for ${pet.name}. We’ll contact you soon!`);
  };

  return (
    <ImageBackground
      source={require("../assets/manig.jpg")} // adjust to your image path
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Adoptable Pets</Text>
          <FlatList
            data={adoptables}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 24 }}
            renderItem={({ item }) => (
              <View style={styles.petItem}>
                <Text style={styles.petName}>
                  {item.name} ({item.age})
                </Text>
                <Text style={styles.petDesc}>{item.desc}</Text>
                <TouchableOpacity
                  style={styles.inquireButton}
                  onPress={() => handleInquire(item)}
                >
                  <Text style={styles.inquireText}>Inquire</Text>
                </TouchableOpacity>
              </View>
            )}
          />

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
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 16, color: "#2c3e50" },
  petItem: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  petName: { fontSize: 16, fontWeight: "600", color: "#2c3e50" },
  petDesc: { fontSize: 14, color: "#555", marginVertical: 4 },
  inquireButton: {
    backgroundColor: "#4baea0",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginTop: 8,
  },
  inquireText: { color: "#fff", fontWeight: "600" },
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
