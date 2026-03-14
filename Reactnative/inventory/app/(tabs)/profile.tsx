import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { auth } from "../../FirebaseConfig";
import { getSalesHistory, DaySummary } from "../../services/salesService";

export default function ProfileScreen() {
  const router = useRouter();
  const user = auth.currentUser;
  const [history, setHistory] = useState<DaySummary[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await getSalesHistory();
      setHistory(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  const totalAllTime = history.reduce((sum, d) => sum + d.totalSales, 0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        <View style={styles.avatarCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.email?.charAt(0).toUpperCase() ?? "U"}
            </Text>
          </View>
          <View style={styles.avatarInfo}>
            <Text style={styles.userName}>Admin Thalia</Text>
            <Text style={styles.userEmail}>
              {user?.email ?? "user@example.com"}
            </Text>
            <View style={styles.roleBadge}>
              <MaterialCommunityIcons name="store" size={12} color="#2D6CDF" />
              <Text style={styles.roleText}>Inventory Staff</Text>
            </View>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{history.length}</Text>
            <Text style={styles.statLabel}>Days Saved</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {history.reduce((sum, d) => sum + d.totalItems, 0)}
            </Text>
            <Text style={styles.statLabel}>Items Sold</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              ₱{(totalAllTime / 1000).toFixed(1)}k
            </Text>
            <Text style={styles.statLabel}>Total Sales</Text>
          </View>
        </View>

        {/* Sales History */}
        <View style={styles.sectionHeader}>
          <Ionicons name="calendar-outline" size={18} color="#2D6CDF" />
          <Text style={styles.sectionTitle}>Sales History</Text>
        </View>

        {loadingHistory ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator color="#2D6CDF" />
            <Text style={styles.loadingText}>Loading history...</Text>
          </View>
        ) : history.length === 0 ? (
          <View style={styles.emptyBox}>
            <MaterialCommunityIcons
              name="calendar-blank"
              size={36}
              color="#1E3A54"
            />
            <Text style={styles.emptyText}>No saved days yet</Text>
          </View>
        ) : (
          history.map((day) => (
            <TouchableOpacity
              key={day.id}
              style={styles.historyCard}
              onPress={() =>
                setExpandedId(expandedId === day.id ? null : day.id!)
              }
              activeOpacity={0.8}
            >
              <View style={styles.historyTop}>
                <View style={styles.historyLeft}>
                  <View style={styles.historyIcon}>
                    <Ionicons
                      name="receipt-outline"
                      size={18}
                      color="#2D6CDF"
                    />
                  </View>
                  <View>
                    <Text style={styles.historyDate}>{day.date}</Text>
                    <Text style={styles.historyMeta}>
                      {day.entries.length} entries · {day.totalItems} items
                    </Text>
                  </View>
                </View>
                <View style={styles.historyRight}>
                  <Text style={styles.historyTotal}>
                    ₱{day.totalSales.toFixed(2)}
                  </Text>
                  <Ionicons
                    name={expandedId === day.id ? "chevron-up" : "chevron-down"}
                    size={14}
                    color="#3A5068"
                  />
                </View>
              </View>

              {expandedId === day.id && (
                <View style={styles.historyEntries}>
                  {day.entries.map((entry, i) => (
                    <View key={i} style={styles.entryRow}>
                      <Text style={styles.entryName}>
                        {entry.brand} · {entry.product} · {entry.variant}
                      </Text>
                      <Text style={styles.entryValue}>
                        {entry.qty}x ₱{(entry.qty * entry.price).toFixed(2)}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </TouchableOpacity>
          ))
        )}

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Inventory System v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D1B2A" },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  headerTitle: { fontSize: 22, fontWeight: "800", color: "#E8F0FE" },
  avatarCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#112236",
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1E3A54",
    marginBottom: 16,
    gap: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#2D6CDF",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { fontSize: 28, fontWeight: "900", color: "#fff" },
  avatarInfo: { flex: 1 },
  userName: { fontSize: 18, fontWeight: "800", color: "#E8F0FE" },
  userEmail: { fontSize: 13, color: "#3A5068", marginTop: 2 },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 6,
    backgroundColor: "#0D1B2A",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#1E3A54",
  },
  roleText: { fontSize: 11, color: "#2D6CDF", fontWeight: "700" },
  statsRow: {
    flexDirection: "row",
    backgroundColor: "#112236",
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1E3A54",
    marginBottom: 16,
    alignItems: "center",
  },
  statCard: { flex: 1, alignItems: "center" },
  statDivider: { width: 1, height: 36, backgroundColor: "#1E3A54" },
  statValue: { fontSize: 20, fontWeight: "900", color: "#2D6CDF" },
  statLabel: {
    fontSize: 10,
    color: "#3A5068",
    marginTop: 3,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: "800", color: "#E8F0FE" },
  loadingBox: { alignItems: "center", gap: 8, paddingVertical: 20 },
  loadingText: { color: "#3A5068", fontSize: 13 },
  emptyBox: { alignItems: "center", gap: 8, paddingVertical: 30 },
  emptyText: { color: "#3A5068", fontSize: 13 },
  historyCard: {
    marginHorizontal: 20,
    backgroundColor: "#112236",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#1E3A54",
    marginBottom: 10,
    overflow: "hidden",
  },
  historyTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
  },
  historyLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  historyIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#0D1B2A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E3A54",
  },
  historyDate: { fontSize: 14, fontWeight: "700", color: "#E8F0FE" },
  historyMeta: { fontSize: 11, color: "#3A5068", marginTop: 2 },
  historyRight: { alignItems: "flex-end", gap: 4 },
  historyTotal: { fontSize: 15, fontWeight: "800", color: "#2D6CDF" },
  historyEntries: {
    borderTopWidth: 1,
    borderTopColor: "#1E3A54",
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 6,
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#0D1B2A",
  },
  entryName: { fontSize: 12, color: "#7A8FA6", flex: 1 },
  entryValue: { fontSize: 12, color: "#2D6CDF", fontWeight: "700" },
  logoutBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 20,
    backgroundColor: "#1A0A0A",
    borderRadius: 14,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: "#EF444433",
    marginBottom: 16,
    marginTop: 8,
  },
  logoutText: { color: "#EF4444", fontWeight: "800", fontSize: 15 },
  version: {
    textAlign: "center",
    color: "#1E3A54",
    fontSize: 11,
    marginBottom: 20,
  },
});
