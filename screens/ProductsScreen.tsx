// screens/ProductsScreen.tsx
import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

const products = [
  {
    id: "1",
    name: "Premium Dog Food",
    price: "₱899",
    category: "Food",
    desc: "High-quality kibble for active dogs.",
  },
  {
    id: "2",
    name: "Cat Toy Bundle",
    price: "₱499",
    category: "Toys",
    desc: "Interactive toys to keep cats engaged.",
  },
  {
    id: "3",
    name: "Grooming Kit",
    price: "₱699",
    category: "Grooming",
    desc: "Brush, shampoo, and nail clippers.",
  },
];

export default function ProductsScreen() {
  const router = useRouter();

  const renderItem = ({ item }: { item: (typeof products)[number] }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/product-details",
          params: {
            id: item.id,
            name: item.name,
            price: item.price,
            desc: item.desc,
          },
        })
      }
    >
      <View style={styles.chip}>
        <Text style={styles.chipText}>{item.category}</Text>
      </View>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>
      <Text style={styles.desc}>{item.desc}</Text>
      <Text style={styles.link}>View details →</Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground
      source={require("../assets/manig.jpg")} // update path/name to your photo
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Shop Products</Text>
          <FlatList
            data={products}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 80 }}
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
  // background image + blend
  background: {
    flex: 1,
    justifyContent: "center", // center image when using contain
  },
  backgroundImage: {
    resizeMode: "contain", // show whole photo without cropping
    alignSelf: "stretch",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(244,247,251,0.80)", // adjust alpha for more/less photo
  },

  // existing UI
  container: { flex: 1, backgroundColor: "transparent", padding: 16 },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#2c3e50",
    marginBottom: 12,
  },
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
  chip: {
    alignSelf: "flex-start",
    backgroundColor: "#e3f6f3",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  chipText: {
    fontSize: 11,
    color: "#2e8b78",
    fontWeight: "600",
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#34495e",
    marginBottom: 4,
  },
  price: { fontSize: 15, fontWeight: "700", color: "#4baea0", marginBottom: 6 },
  desc: { fontSize: 13, color: "#7f8c8d", marginBottom: 8 },
  link: { fontSize: 13, color: "#2980b9", fontWeight: "600" },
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
