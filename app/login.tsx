import { Link, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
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
import { useSession } from "@/context/SessionContext";
import api from "@/services/api";

export default function LoginScreen() {
  const router = useRouter();
  const { user, setUser } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Si ya hay sesión activa, ir a dashboard
  useEffect(() => {
    if (user?.correo) {
      router.replace("/dashboard");
    }
  }, [user, router]);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        "Campos incompletos",
        "Ingresa tu correo y contraseña para continuar.",
      );
      return;
    }

    setLoading(true);

    const demoEmail = "prueba@smartgov.com";
    const demoPassword = "123456";

    // Primero intenta con el servidor
    try {
      const response = await api.post("/login", {
        correo: email.trim().toLowerCase(),
        password,
      });

      if (response.data?.success) {
        const userData = response.data.usuario || {
          nombre: "Usuario",
          correo: email.trim().toLowerCase(),
        };
        await setUser(userData);
        router.replace("/dashboard");
        return;
      }

      if (
        email.trim().toLowerCase() === demoEmail &&
        password === demoPassword
      ) {
        await setUser({ nombre: "Prueba", correo: demoEmail });
        router.replace("/dashboard");
        return;
      }

      // Respuesta del servidor pero no exitosa (credenciales inválidas, etc)
      Alert.alert(
        "Inicio de sesión",
        response.data?.mensaje || "Correo o contraseña incorrectos.",
      );
      setLoading(false);
    } catch (error: any) {
      // Error de red o timeout
      const isNetworkError =
        error?.code === "ECONNABORTED" ||
        error?.code === "ENOTFOUND" ||
        error?.code === "ECONNREFUSED" ||
        !error?.response;

      if (isNetworkError) {
        if (
          email.trim().toLowerCase() === demoEmail &&
          password === demoPassword
        ) {
          await setUser({ nombre: "Prueba", correo: demoEmail });
          router.replace("/dashboard");
          return;
        }

        Alert.alert(
          "Sin conexión al servidor",
          "No se puede conectar al backend. Usa las credenciales de prueba:\n\nCorreo: prueba@smartgov.com\nContraseña: 123456",
        );
      } else {
        // Otro tipo de error
        Alert.alert(
          "Error",
          error?.response?.data?.mensaje ||
            "No fue posible completar la solicitud.",
        );
      }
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
          <Text style={styles.eyebrow}>Yau SmartGov</Text>
          <Text style={styles.title}>Accede a tu panel</Text>
          <Text style={styles.subtitle}>
            Gestiona trámites, alertas y seguimiento ciudadano en un solo lugar.
          </Text>

          <CustomInput
            label="Correo institucional"
            value={email}
            onChangeText={setEmail}
            placeholder="usuario@smartgov.com"
            keyboardType="email-address"
          />
          <CustomInput
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
          />

          <CustomButton
            title="Iniciar sesión"
            onPress={handleLogin}
            loading={loading}
          />

          <View style={styles.helperBox}>
            <Text style={styles.helperTitle}>Credenciales de prueba</Text>
            <Text style={styles.helperText}>Correo: prueba@smartgov.com</Text>
            <Text style={styles.helperText}>Contraseña: 123456</Text>
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>¿No tienes cuenta?</Text>
            <Link href="/registro" style={styles.link}>
              Crear una
            </Link>
          </View>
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
  helperBox: {
    backgroundColor: "#eff6ff",
    borderRadius: 16,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#dbeafe",
  },
  helperTitle: {
    color: "#0f172a",
    fontWeight: "700",
    fontSize: 13,
    marginBottom: 4,
  },
  helperText: {
    color: "#475569",
    fontSize: 12,
    marginTop: 2,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 16,
  },
  footerText: {
    color: "#475569",
  },
  link: {
    color: "#2563eb",
    fontWeight: "700",
  },
});
