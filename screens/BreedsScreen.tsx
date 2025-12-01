// screens/BreedsScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

const breeds = [
  {
    name: "Labrador Retriever",
    desc: "Friendly, outgoing, great with families and kids.",
    tag: "Family",
  },
  {
    name: "Shih Tzu",
    desc: "Affectionate, playful, good for apartment living.",
    tag: "Small",
  },
  {
    name: "German Shepherd",
    desc: "Loyal, intelligent, excellent guard and working dog.",
    tag: "Active",
  },
];

export default function BreedsScreen() {
  const [selected, setSelected] = useState<string | null>(null);
  const router = useRouter();

  const handleSelect = (name: string) => {
    setSelected((prev) => (prev === name ? null : name));
  };

  return (
    <ImageBackground
      source={require("../assets/sbapn.jpg")} // adjust to your photo path
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Dog Breeds</Text>
          <Text style={styles.subtitle}>
            Tap a breed card to highlight it for your presentation.
          </Text>

          <FlatList
            data={breeds}
            keyExtractor={(item) => item.name}
            contentContainerStyle={{ paddingBottom: 24 }}
            renderItem={({ item }) => {
              const isActive = selected === item.name;
              return (
                <TouchableOpacity
                  style={[
                    styles.breedItem,
                    isActive && {
                      borderColor: "#4baea0",
                      backgroundColor: "#e8fff8",
                    },
                  ]}
                  activeOpacity={0.8}
                  onPress={() => handleSelect(item.name)}
                >
                  <View style={styles.breedHeader}>
                    <Text style={styles.breedName}>{item.name}</Text>
                    <View style={styles.tagChip}>
                      <Text style={styles.tagText}>{item.tag}</Text>
                    </View>
                  </View>
                  <Text style={styles.breedDesc}>{item.desc}</Text>
                  {isActive && (
                    <Text style={styles.breedNote}>
                      Selected breed for demo. You can explain why this breed is
                      a good fit.
                    </Text>
                  )}
                </TouchableOpacity>
              );
            }}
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
  title: { fontSize: 22, fontWeight: "800", marginBottom: 4, color: "#2c3e50" },
  subtitle: {
    fontSize: 13,
    color: "#7f8c8d",
    marginBottom: 12,
  },
  breedItem: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  breedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  breedName: { fontSize: 16, fontWeight: "700", color: "#2c3e50" },
  breedDesc: { fontSize: 13, color: "#555", marginTop: 4 },
  tagChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#e3f6f3",
  },
  tagText: { fontSize: 11, color: "#2e8b78", fontWeight: "600" },
  breedNote: {
    marginTop: 6,
    fontSize: 12,
    color: "#4baea0",
    fontWeight: "600",
  },
  homeButton: {
    marginTop: 4,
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
