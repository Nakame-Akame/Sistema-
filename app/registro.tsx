import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { CustomButton } from "@/components/CustomButton";
import { CustomInput } from "@/components/CustomInput";
import api from "@/services/api";

export default function RegistroScreen() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nombre.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert(
        "Información incompleta",
        "Completa todos los campos para crear tu usuario.",
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Contraseñas distintas",
        "La confirmación no coincide con la contraseña.",
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Contraseña muy corta",
        "La contraseña debe tener al menos 6 caracteres.",
      );
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/registro", {
        nombre: nombre.trim(),
        correo: email.trim().toLowerCase(),
        password,
      });

      if (response.data?.success) {
        Alert.alert(
          "¡Registro exitoso!",
          "Tu cuenta fue creada. Ahora puedes iniciar sesión.",
          [{ text: "Aceptar", onPress: () => router.replace("/login") }],
        );
        return;
      }

      Alert.alert(
        "No se pudo registrar",
        response.data?.mensaje || "Intenta con otro correo.",
      );
    } catch (error: any) {
      const isNetworkError =
        error?.code === "ECONNABORTED" ||
        error?.code === "ENOTFOUND" ||
        error?.code === "ECONNREFUSED" ||
        !error?.response;

      if (isNetworkError) {
        Alert.alert(
          "Sin conexión",
          "No se puede contactar al servidor. Intenta de nuevo en unos momentos.",
        );
      } else {
        Alert.alert(
          "Error",
          error?.response?.data?.mensaje || "No fue posible registrarse.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.screen}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.eyebrow}>Nuevo usuario</Text>
          <Text style={styles.title}>Crea tu cuenta</Text>
          <Text style={styles.subtitle}>
            Regístrate para visualizar trámites, alertas y seguimiento de tu
            ciudad.
          </Text>

          <CustomInput
            label="Nombre completo"
            value={nombre}
            onChangeText={setNombre}
            placeholder="José Pérez"
          />
          <CustomInput
            label="Correo"
            value={email}
            onChangeText={setEmail}
            placeholder="jose@correo.com"
            keyboardType="email-address"
          />
          <CustomInput
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            placeholder="Mínimo 6 caracteres"
            secureTextEntry
          />
          <CustomInput
            label="Confirmar contraseña"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Repite tu contraseña"
            secureTextEntry
          />

          <CustomButton
            title="Crear cuenta"
            onPress={handleRegister}
            loading={loading}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#edf4ff",
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 18,
    borderWidth: 1,
    borderColor: "#dbeafe",
    shadowColor: "#1e3a8a",
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  eyebrow: {
    color: "#2563eb",
    textTransform: "uppercase",
    letterSpacing: 1.6,
    fontSize: 11,
    fontWeight: "700",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#162033",
    marginTop: 6,
  },
  subtitle: {
    color: "#5b6b85",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 18,
  },
});
