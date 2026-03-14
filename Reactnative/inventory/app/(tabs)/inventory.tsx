import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

interface Item {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  lowStockThreshold: number;
}

const MOCK_ITEMS: Item[] = [
  {
    id: "1",
    name: "Red Apple",
    category: "Fruits",
    stock: 120,
    price: 1.99,
    lowStockThreshold: 20,
  },
  {
    id: "2",
    name: "Orange Juice",
    category: "Beverages",
    stock: 8,
    price: 3.49,
    lowStockThreshold: 10,
  },
  {
    id: "3",
    name: "White Bread",
    category: "Bakery",
    stock: 45,
    price: 2.25,
    lowStockThreshold: 15,
  },
  {
    id: "4",
    name: "Whole Milk",
    category: "Dairy",
    stock: 5,
    price: 1.75,
    lowStockThreshold: 10,
  },
  {
    id: "5",
    name: "Chicken Breast",
    category: "Meat",
    stock: 30,
    price: 5.99,
    lowStockThreshold: 10,
  },
  {
    id: "6",
    name: "Brown Rice",
    category: "Grains",
    stock: 200,
    price: 2.5,
    lowStockThreshold: 30,
  },
];

export default function InventoryScreen() {
  const [search, setSearch] = useState("");
  const [items] = useState<Item[]>(MOCK_ITEMS);

  const filtered = items.filter(
    (i) =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.category.toLowerCase().includes(search.toLowerCase())
  );

  const lowStockCount = items.filter(
    (i) => i.stock <= i.lowStockThreshold
  ).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSub}>Stock Overview</Text>
          <Text style={styles.headerTitle}>Inventory</Text>
        </View>
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <MaterialCommunityIcons
            name="package-variant-closed"
            size={20}
            color="#2D6CDF"
          />
          <Text style={styles.statValue}>{items.length}</Text>
          <Text style={styles.statLabel}>Total Items</Text>
        </View>
        <View
          style={[styles.statCard, lowStockCount > 0 && styles.statCardWarn]}
        >
          <Ionicons
            name="warning-outline"
            size={20}
            color={lowStockCount > 0 ? "#F59E0B" : "#2D6CDF"}
          />
          <Text
            style={[
              styles.statValue,
              lowStockCount > 0 && styles.statValueWarn,
            ]}
          >
            {lowStockCount}
          </Text>
          <Text style={styles.statLabel}>Low Stock</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="pricetag-outline" size={20} color="#2D6CDF" />
          <Text style={styles.statValue}>
            ₱{items.reduce((s, i) => s + i.stock * i.price, 0).toFixed(0)}
          </Text>
          <Text style={styles.statLabel}>Stock Value</Text>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color="#3A5068" />
        <TextInput
          placeholder="Search items or category..."
          placeholderTextColor="#3A5068"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isLow = item.stock <= item.lowStockThreshold;
          return (
            <View style={styles.itemCard}>
              <View style={styles.itemLeft}>
                <View style={[styles.itemIcon, isLow && styles.itemIconWarn]}>
                  <MaterialCommunityIcons
                    name="package-variant"
                    size={20}
                    color={isLow ? "#F59E0B" : "#2D6CDF"}
                  />
                </View>
                <View>
                  <View style={styles.itemNameRow}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    {isLow && (
                      <View style={styles.lowBadge}>
                        <Text style={styles.lowBadgeText}>LOW</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.itemCategory}>{item.category}</Text>
                  <Text style={styles.itemPrice}>
                    ₱{item.price.toFixed(2)} per unit
                  </Text>
                </View>
              </View>
              <View style={styles.itemRight}>
                <Text
                  style={[styles.stockCount, isLow && styles.stockCountWarn]}
                >
                  {item.stock}
                </Text>
                <Text style={styles.stockLabel}>in stock</Text>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D1B2A" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerSub: {
    fontSize: 12,
    color: "#3A5068",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#E8F0FE",
    marginTop: 2,
  },
  addBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#2D6CDF",
    justifyContent: "center",
    alignItems: "center",
  },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#112236",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: "#1E3A54",
  },
  statCardWarn: { borderColor: "#F59E0B33", backgroundColor: "#1A1500" },
  statValue: { fontSize: 18, fontWeight: "800", color: "#E8F0FE" },
  statValueWarn: { color: "#F59E0B" },
  statLabel: {
    fontSize: 10,
    color: "#3A5068",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#112236",
    marginHorizontal: 20,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: "#1E3A54",
    marginBottom: 16,
    gap: 10,
  },
  searchInput: { flex: 1, color: "#E8F0FE", fontSize: 14, outlineWidth: 0 },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  itemCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#112236",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#1E3A54",
  },
  itemLeft: { flexDirection: "row", alignItems: "center", gap: 12, flex: 1 },
  itemIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#0D1B2A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E3A54",
  },
  itemIconWarn: { borderColor: "#F59E0B55", backgroundColor: "#1A1500" },
  itemNameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  itemName: { fontSize: 14, fontWeight: "700", color: "#E8F0FE" },
  itemCategory: { fontSize: 11, color: "#3A5068", marginTop: 2 },
  itemPrice: { fontSize: 11, color: "#2D6CDF", marginTop: 1 },
  lowBadge: {
    backgroundColor: "#F59E0B22",
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderWidth: 1,
    borderColor: "#F59E0B55",
  },
  lowBadgeText: {
    fontSize: 9,
    color: "#F59E0B",
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  itemRight: { alignItems: "flex-end" },
  stockCount: { fontSize: 22, fontWeight: "900", color: "#2D6CDF" },
  stockCountWarn: { color: "#F59E0B" },
  stockLabel: {
    fontSize: 10,
    color: "#3A5068",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
