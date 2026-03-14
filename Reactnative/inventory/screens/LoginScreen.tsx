import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { signInWithEmailAndPassword, AuthError } from "firebase/auth";
import { auth } from "../FirebaseConfig";
import { useRouter } from "expo-router";
import Toast from "react-native-toast-message";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    // Basic validation
    if (!email || !password) {
      Toast.show({
        type: "error",
        text1: "Missing Fields",
        text2: "Please enter your email and password.",
        position: "top",
      });
      return;
    }

    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log("Logged in:", userCredential.user);

      Toast.show({
        type: "success",
        text1: "Welcome back! 👋",
        text2: "You have successfully logged in.",
        position: "top",
        visibilityTime: 2000,
      });

      // Small delay so user sees the toast before navigating
      setTimeout(() => {
        router.replace("/(tabs)");
      }, 1500);
    } catch (error) {
      const err = error as AuthError;

      // Friendly error messages based on Firebase error codes
      let message = "Something went wrong. Please try again.";
      if (
        err.code === "auth/user-not-found" ||
        err.code === "auth/wrong-password"
      ) {
        message = "Invalid email or password.";
      } else if (err.code === "auth/invalid-email") {
        message = "Please enter a valid email address.";
      } else if (err.code === "auth/too-many-requests") {
        message = "Too many attempts. Please try again later.";
      } else if (err.code === "auth/network-request-failed") {
        message = "Network error. Check your connection.";
      }

      Toast.show({
        type: "error",
        text1: "Login Failed",
        text2: message,
        position: "top",
        visibilityTime: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Background accent circles */}
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />

      {/* Logo + Title */}
      <View style={styles.brandRow}>
        <View style={styles.logoWrapper}>
          <MaterialCommunityIcons
            name="package-variant-closed"
            size={36}
            color="#fff"
          />
        </View>
        <View style={styles.titleBlock}>
          <Text style={styles.titleMain}>INVEN</Text>
          <Text style={styles.titleAccent}>TORY</Text>
        </View>
      </View>

      <Text style={styles.subtitle}>Sign in to manage your stock</Text>

      {/* Card */}
      <View style={styles.card}>
        <View style={styles.inputContainer}>
          <Ionicons
            name="mail-outline"
            size={18}
            color="#2D6CDF"
            style={styles.icon}
          />
          <TextInput
            placeholder="Email address"
            placeholderTextColor="#4A6080"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons
            name="lock-closed-outline"
            size={18}
            color="#2D6CDF"
            style={styles.icon}
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#4A6080"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <View style={styles.buttonInner}>
              <Text style={styles.buttonText}>Login</Text>
              <Ionicons name="arrow-forward" size={18} color="#fff" />
            </View>
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>© 2025 Inventory System</Text>

      {/* Toast must be last so it renders on top */}
      <Toast />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
    backgroundColor: "#0D1B2A",
    overflow: "hidden",
  },
  bgCircle1: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "#1A3A5C",
    top: -80,
    right: -80,
    opacity: 0.6,
  },
  bgCircle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#2D6CDF",
    bottom: -60,
    left: -60,
    opacity: 0.2,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 14,
  },
  logoWrapper: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: "#2D6CDF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#2D6CDF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
  titleBlock: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  titleMain: {
    fontSize: 42,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 4,
    lineHeight: 48,
  },
  titleAccent: {
    fontSize: 42,
    fontWeight: "900",
    color: "#2D6CDF",
    letterSpacing: 4,
    lineHeight: 48,
  },
  subtitle: {
    fontSize: 13,
    color: "#7A8FA6",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 36,
  },
  card: {
    width: "100%",
    backgroundColor: "#112236",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "#1E3A54",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0D1B2A",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1E3A54",
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 14,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#E8F0FE",
    outlineWidth: 0,
  },
  button: {
    backgroundColor: "#2D6CDF",
    borderRadius: 12,
    paddingVertical: 15,
    marginTop: 6,
    shadowColor: "#2D6CDF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonInner: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  buttonText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
    letterSpacing: 1,
  },
  footer: {
    marginTop: 32,
    fontSize: 11,
    color: "#3A5068",
    letterSpacing: 1,
  },
});
