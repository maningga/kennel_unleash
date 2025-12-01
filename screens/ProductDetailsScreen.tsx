// screens/ProductDetailsScreen.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ProductDetailsScreen() {
  const router = useRouter();
  const { name, price, desc } = useLocalSearchParams<{
    name?: string;
    price?: string;
    desc?: string;
  }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name || "Product"}</Text>
      <Text style={styles.price}>{price || ""}</Text>
      <Text style={styles.desc}>{desc || ""}</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back to products</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 22, fontWeight: "800", color: "#2c3e50", marginBottom: 8 },
  price: { fontSize: 18, fontWeight: "700", color: "#4baea0", marginBottom: 12 },
  desc: { fontSize: 14, color: "#555", marginBottom: 24 },
  button: {
    backgroundColor: "#4baea0",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
