import { useRouter } from "expo-router";
import React from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { useSession } from "@/context/SessionContext";

export default function PerfilScreen() {
  const router = useRouter();
  const { user, logout } = useSession();

  const handleLogout = async () => {
    Alert.alert("Cerrar sesión", "¿Deseas salir de tu cuenta?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Salir",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/login");
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.eyebrow}>Perfil</Text>
      <Text style={styles.title}>Mi cuenta</Text>
      <Text style={styles.subtitle}>
        Aquí puedes ver los datos principales del ciudadano y los ajustes de
        uso.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nombre</Text>
        <Text style={styles.value}>{user?.nombre || "Sin nombre"}</Text>
        <Text style={styles.label}>Correo</Text>
        <Text style={styles.value}>{user?.correo || "Sin correo"}</Text>
        <Text style={styles.label}>Rol</Text>
        <Text style={styles.value}>Ciudadano / Usuario institucional</Text>
      </View>

      <View style={styles.card}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Preferencias</Text>
        <Text style={styles.item}>Notificaciones por correo: activadas</Text>
        <Text style={styles.item}>Alertas de trámites: diarias</Text>
        <Text style={styles.item}>Tema: automático</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#edf4ff" },
  container: { padding: 20, paddingBottom: 36 },
  eyebrow: {
    color: "#2563eb",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    fontSize: 11,
    fontWeight: "700",
  },
  title: { fontSize: 28, fontWeight: "800", color: "#162033", marginTop: 6 },
  subtitle: {
    color: "#5b6b85",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 14,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#dbeafe",
    shadowColor: "#0f172a",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  label: { color: "#5b6b85", fontSize: 12, marginTop: 6 },
  value: { color: "#162033", fontSize: 16, fontWeight: "700", marginTop: 2 },
  logoutButton: {
    backgroundColor: "#ef4444",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
  sectionTitle: {
    color: "#162033",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
  },
  item: { color: "#5b6b85", fontSize: 13, marginTop: 4 },
});
