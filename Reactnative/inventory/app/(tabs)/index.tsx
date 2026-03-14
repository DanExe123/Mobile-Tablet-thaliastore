import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Modal,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import {
  addSale,
  getTodaySales,
  deleteSale,
  updateSale,
  saveDaySummaryAndClear,
  SaleEntry,
} from "../../services/salesService";
import Toast from "react-native-toast-message";

const EDIT_PASSWORD = "thalia143255";

export default function DailySalesScreen() {
  const [brand, setBrand] = useState("");
  const [product, setProduct] = useState("");
  const [variant, setVariant] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [sales, setSales] = useState<SaleEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [savingDay, setSavingDay] = useState(false);
  const [confirmSaveModal, setConfirmSaveModal] = useState(false);

  // ✅ Single password modal — handles both "edit" and "saveDay"
  const [passwordModal, setPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordPurpose, setPasswordPurpose] = useState<"edit" | "saveDay">(
    "edit"
  );
  const [pendingEditItem, setPendingEditItem] = useState<SaleEntry | null>(
    null
  );

  const [editModal, setEditModal] = useState(false);
  const [editItem, setEditItem] = useState<SaleEntry | null>(null);
  const [editBrand, setEditBrand] = useState("");
  const [editProduct, setEditProduct] = useState("");
  const [editVariant, setEditVariant] = useState("");
  const [editQty, setEditQty] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editLoading, setEditLoading] = useState(false);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const todayKey = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const totalSales = sales.reduce((sum, s) => sum + s.qty * s.price, 0);
  const totalItems = sales.reduce((sum, s) => sum + s.qty, 0);

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      setFetching(true);
      const data = await getTodaySales();
      setSales(data);
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Failed to load sales",
        text2: "Please check your connection.",
        position: "top",
      });
    } finally {
      setFetching(false);
    }
  };

  const handleAdd = async () => {
    if (!brand || !product || !variant || !qty || !price) {
      Toast.show({
        type: "error",
        text1: "Missing Fields",
        text2: "Please fill in all fields.",
        position: "top",
      });
      return;
    }
    setLoading(true);
    try {
      const now = new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
      const newSale = {
        brand,
        product,
        variant,
        qty: Number(qty),
        price: Number(price),
        time: now,
      };
      const id = await addSale(newSale);
      setSales([{ id, ...newSale }, ...sales]);
      setBrand("");
      setProduct("");
      setVariant("");
      setQty("");
      setPrice("");
      Toast.show({
        type: "success",
        text1: "Sale logged!",
        text2: `${brand} ${product} added successfully.`,
        position: "top",
        visibilityTime: 2000,
      });
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Failed to log sale",
        text2: "Please try again.",
        position: "top",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteSale(id);
      setSales(sales.filter((s) => s.id !== id));
      Toast.show({
        type: "success",
        text1: "Sale removed",
        position: "top",
        visibilityTime: 1500,
      });
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Failed to delete",
        text2: "Please try again.",
        position: "top",
      });
    }
  };

  // ✅ Edit button → password modal (purpose: "edit")
  const handleEditPress = (item: SaleEntry) => {
    setPendingEditItem(item);
    setPasswordInput("");
    setPasswordPurpose("edit");
    setPasswordModal(true);
  };

  // ✅ Save Day button → password modal (purpose: "saveDay")
  const handleSaveDay = () => {
    if (sales.length === 0) {
      Toast.show({
        type: "error",
        text1: "No Sales",
        text2: "Add sales before saving the day.",
        position: "top",
      });
      return;
    }
    setPasswordInput("");
    setPasswordPurpose("saveDay");
    setPasswordModal(true);
  };

  // ✅ One handler routes to the right action after correct password
  const handlePasswordSubmit = () => {
    if (passwordInput !== EDIT_PASSWORD) {
      Toast.show({
        type: "error",
        text1: "Wrong Password",
        text2: "You are not authorized.",
        position: "top",
      });
      return;
    }
    setPasswordModal(false);
    setPasswordInput("");

    if (passwordPurpose === "saveDay") {
      setConfirmSaveModal(true);
    } else if (passwordPurpose === "edit" && pendingEditItem) {
      setEditItem(pendingEditItem);
      setEditBrand(pendingEditItem.brand);
      setEditProduct(pendingEditItem.product);
      setEditVariant(pendingEditItem.variant);
      setEditQty(String(pendingEditItem.qty));
      setEditPrice(String(pendingEditItem.price));
      setEditModal(true);
    }
  };

  const handleEditSave = async () => {
    if (!editBrand || !editProduct || !editVariant || !editQty || !editPrice) {
      Toast.show({
        type: "error",
        text1: "Missing Fields",
        text2: "Please fill in all fields.",
        position: "top",
      });
      return;
    }
    setEditLoading(true);
    try {
      const updated = {
        brand: editBrand,
        product: editProduct,
        variant: editVariant,
        qty: Number(editQty),
        price: Number(editPrice),
      };
      await updateSale(editItem!.id!, updated);
      setSales(
        sales.map((s) => (s.id === editItem!.id ? { ...s, ...updated } : s))
      );
      setEditModal(false);
      Toast.show({
        type: "success",
        text1: "Sale updated!",
        position: "top",
        visibilityTime: 2000,
      });
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Failed to update",
        text2: "Please try again.",
        position: "top",
      });
    } finally {
      setEditLoading(false);
    }
  };

  const confirmSaveDay = async () => {
    setSavingDay(true);
    setConfirmSaveModal(false);
    try {
      await saveDaySummaryAndClear(sales, todayKey);
      setSales([]);
      Toast.show({
        type: "success",
        text1: "Day Saved! ✅",
        text2: `${sales.length} sales totaling ₱${totalSales.toFixed(
          2
        )} saved.`,
        position: "top",
        visibilityTime: 3000,
      });
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Failed to save day",
        text2: "Please try again.",
        position: "top",
      });
    } finally {
      setSavingDay(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerDate}>{today}</Text>
            <Text style={styles.headerTitle}>Daily Sales Log</Text>
          </View>

          <TouchableOpacity
            style={[
              styles.saveDayBtn,
              (savingDay || sales.length === 0) && { opacity: 0.4 },
            ]}
            onPress={handleSaveDay}
            disabled={savingDay || sales.length === 0}
          >
            {savingDay ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Ionicons name="save-outline" size={16} color="#fff" />
                <Text style={styles.saveDayText}>Save Day</Text>
              </>
            )}
          </TouchableOpacity>

          <View style={styles.totalBadge}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₱{totalSales.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.form}>
          <TextInput
            placeholder="Brand Name"
            placeholderTextColor="#3A5068"
            style={[styles.input, { marginBottom: 8 }]}
            value={brand}
            onChangeText={setBrand}
          />
          <TextInput
            placeholder="Charger, Earphones, ..."
            placeholderTextColor="#3A5068"
            style={[styles.input, { marginBottom: 8 }]}
            value={product}
            onChangeText={setProduct}
          />
          <TextInput
            placeholder="Type-C, iOS, ..."
            placeholderTextColor="#3A5068"
            style={[styles.input, { marginBottom: 8 }]}
            value={variant}
            onChangeText={setVariant}
          />
          <View style={styles.formRow}>
            <TextInput
              placeholder="Qty"
              placeholderTextColor="#3A5068"
              style={[styles.input, { flex: 1 }]}
              value={qty}
              onChangeText={setQty}
              keyboardType="numeric"
            />
            <TextInput
              placeholder="Price"
              placeholderTextColor="#3A5068"
              style={[styles.input, { flex: 1 }]}
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
            />
          </View>
          <TouchableOpacity
            style={[styles.addButton, loading && { opacity: 0.6 }]}
            onPress={handleAdd}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Ionicons name="add" size={20} color="#fff" />
                <Text style={styles.addButtonText}>Log Sale</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {fetching ? (
          <View style={styles.empty}>
            <ActivityIndicator color="#2D6CDF" size="large" />
            <Text style={styles.emptyText}>Loading sales...</Text>
          </View>
        ) : (
          <FlatList
            data={sales}
            keyExtractor={(item) => item.id ?? item.time}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.empty}>
                <Text style={styles.emptyEmoji}>🌅</Text>
                <Text style={styles.emptyTitle}>New Day, New Record!</Text>
                <Text style={styles.emptyText}>
                  No sales logged yet for today.
                </Text>
                <Text style={styles.emptyHint}>
                  Add your first sale above to get started.
                </Text>
              </View>
            }
            renderItem={({ item }) => (
              <View style={styles.saleCard}>
                <View style={styles.saleLeft}>
                  <View style={styles.saleIcon}>
                    <Ionicons name="cart-outline" size={18} color="#2D6CDF" />
                  </View>
                  <View>
                    <Text style={styles.saleItem}>
                      {item.brand} · {item.product}
                    </Text>
                    <Text style={styles.saleMeta}>
                      {item.variant} · {item.qty} pcs · ₱{item.price.toFixed(2)}{" "}
                      · {item.time}
                    </Text>
                  </View>
                </View>
                <View style={styles.saleRight}>
                  <Text style={styles.saleTotal}>
                    ₱{(item.qty * item.price).toFixed(2)}
                  </Text>
                  <View style={styles.actionRow}>
                    <TouchableOpacity
                      style={styles.editBtn}
                      onPress={() => handleEditPress(item)}
                    >
                      <Ionicons
                        name="pencil-outline"
                        size={15}
                        color="#2D6CDF"
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDelete(item.id!)}>
                      <Ionicons
                        name="trash-outline"
                        size={15}
                        color="#3A5068"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          />
        )}
      </KeyboardAvoidingView>

      {/* ✅ Password Modal — shared for Edit and Save Day */}
      <Modal
        visible={passwordModal}
        transparent
        animationType="fade"
        onRequestClose={() => setPasswordModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setPasswordModal(false)}
        >
          <TouchableOpacity style={styles.modalCard} activeOpacity={1}>
            <View style={styles.modalHeader}>
              <Ionicons name="lock-closed-outline" size={24} color="#2D6CDF" />
              <Text style={styles.modalTitle}>Enter Password</Text>
            </View>
            <Text style={styles.modalSub}>
              {passwordPurpose === "saveDay"
                ? "Enter admin password to save and close today's sales."
                : "This action is protected. Enter admin password to edit."}
            </Text>
            <TextInput
              placeholder="Password"
              placeholderTextColor="#3A5068"
              secureTextEntry
              style={styles.modalInput}
              value={passwordInput}
              onChangeText={setPasswordInput}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setPasswordModal(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={handlePasswordSubmit}
              >
                <Text style={styles.confirmBtnText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Confirm Save Day Modal */}
      <Modal
        visible={confirmSaveModal}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmSaveModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setConfirmSaveModal(false)}
        >
          <TouchableOpacity style={styles.modalCard} activeOpacity={1}>
            <View style={styles.modalHeader}>
              <Ionicons name="save-outline" size={24} color="#2D6CDF" />
              <Text style={styles.modalTitle}>Save Today's Sales?</Text>
            </View>
            <Text style={styles.modalSub}>
              This will save {sales.length} entries totaling ₱
              {totalSales.toFixed(2)} to your sales history.
            </Text>
            <View style={styles.modalStats}>
              <View style={styles.modalStatItem}>
                <Text style={styles.modalStatValue}>{sales.length}</Text>
                <Text style={styles.modalStatLabel}>Entries</Text>
              </View>
              <View style={styles.modalStatDivider} />
              <View style={styles.modalStatItem}>
                <Text style={styles.modalStatValue}>{totalItems}</Text>
                <Text style={styles.modalStatLabel}>Items Sold</Text>
              </View>
              <View style={styles.modalStatDivider} />
              <View style={styles.modalStatItem}>
                <Text style={styles.modalStatValue}>
                  ₱{totalSales.toFixed(0)}
                </Text>
                <Text style={styles.modalStatLabel}>Total</Text>
              </View>
            </View>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setConfirmSaveModal(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={confirmSaveDay}
              >
                <Text style={styles.confirmBtnText}>Save Day</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Edit Modal */}
      <Modal
        visible={editModal}
        transparent
        animationType="slide"
        onRequestClose={() => setEditModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setEditModal(false)}
        >
          <TouchableOpacity style={styles.modalCard} activeOpacity={1}>
            <View style={styles.modalHeader}>
              <Ionicons name="pencil-outline" size={24} color="#2D6CDF" />
              <Text style={styles.modalTitle}>Edit Sale</Text>
            </View>
            <TextInput
              placeholder="Brand Name"
              placeholderTextColor="#3A5068"
              style={[styles.modalInput, { marginBottom: 8 }]}
              value={editBrand}
              onChangeText={setEditBrand}
            />
            <TextInput
              placeholder="Product"
              placeholderTextColor="#3A5068"
              style={[styles.modalInput, { marginBottom: 8 }]}
              value={editProduct}
              onChangeText={setEditProduct}
            />
            <TextInput
              placeholder="Variant"
              placeholderTextColor="#3A5068"
              style={[styles.modalInput, { marginBottom: 8 }]}
              value={editVariant}
              onChangeText={setEditVariant}
            />
            <View style={{ flexDirection: "row", gap: 8, marginBottom: 8 }}>
              <TextInput
                placeholder="Qty"
                placeholderTextColor="#3A5068"
                style={[styles.modalInput, { flex: 1 }]}
                value={editQty}
                onChangeText={setEditQty}
                keyboardType="numeric"
              />
              <TextInput
                placeholder="Price"
                placeholderTextColor="#3A5068"
                style={[styles.modalInput, { flex: 1 }]}
                value={editPrice}
                onChangeText={setEditPrice}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setEditModal(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.confirmBtn, editLoading && { opacity: 0.6 }]}
                onPress={handleEditSave}
                disabled={editLoading}
              >
                {editLoading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <Text style={styles.confirmBtnText}>Save</Text>
                )}
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      <Toast />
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
    gap: 10,
  },
  headerDate: {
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
  saveDayBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#16A34A",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  saveDayText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  totalBadge: {
    backgroundColor: "#112236",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E3A54",
  },
  totalLabel: {
    fontSize: 10,
    color: "#3A5068",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2D6CDF",
    marginTop: 2,
  },
  form: {
    marginHorizontal: 20,
    backgroundColor: "#112236",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1E3A54",
    marginBottom: 16,
  },
  formRow: { flexDirection: "row", gap: 8, marginBottom: 10 },
  input: {
    backgroundColor: "#0D1B2A",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1E3A54",
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#E8F0FE",
    fontSize: 14,
    outlineWidth: 0,
  },
  addButton: {
    backgroundColor: "#2D6CDF",
    borderRadius: 10,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  addButtonText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  saleCard: {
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
  saleLeft: { flexDirection: "row", alignItems: "center", gap: 12, flex: 1 },
  saleIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#0D1B2A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E3A54",
  },
  saleItem: { fontSize: 14, fontWeight: "700", color: "#E8F0FE" },
  saleMeta: { fontSize: 11, color: "#3A5068", marginTop: 2 },
  saleRight: { alignItems: "flex-end", gap: 6 },
  saleTotal: { fontSize: 15, fontWeight: "800", color: "#2D6CDF" },
  actionRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  editBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#0D1B2A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E3A54",
  },
  empty: { alignItems: "center", marginTop: 60, gap: 8 },
  emptyEmoji: { fontSize: 48, marginBottom: 4 },
  emptyTitle: { fontSize: 20, fontWeight: "800", color: "#E8F0FE" },
  emptyText: { color: "#3A5068", fontSize: 14 },
  emptyHint: { color: "#1E3A54", fontSize: 12, marginTop: 2 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: "#112236",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "#1E3A54",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  modalTitle: { fontSize: 18, fontWeight: "800", color: "#E8F0FE" },
  modalSub: { fontSize: 13, color: "#3A5068", marginBottom: 16 },
  modalStats: {
    flexDirection: "row",
    backgroundColor: "#0D1B2A",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    alignItems: "center",
  },
  modalStatItem: { flex: 1, alignItems: "center" },
  modalStatDivider: { width: 1, height: 30, backgroundColor: "#1E3A54" },
  modalStatValue: { fontSize: 18, fontWeight: "800", color: "#2D6CDF" },
  modalStatLabel: {
    fontSize: 10,
    color: "#3A5068",
    textTransform: "uppercase",
    marginTop: 2,
  },
  modalInput: {
    backgroundColor: "#0D1B2A",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1E3A54",
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#E8F0FE",
    fontSize: 14,
    outlineWidth: 0,
    marginBottom: 16,
  },
  modalActions: { flexDirection: "row", gap: 10 },
  cancelBtn: {
    flex: 1,
    backgroundColor: "#0D1B2A",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E3A54",
  },
  cancelBtnText: { color: "#3A5068", fontWeight: "700" },
  confirmBtn: {
    flex: 1,
    backgroundColor: "#2D6CDF",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  confirmBtnText: { color: "#fff", fontWeight: "700" },
});
