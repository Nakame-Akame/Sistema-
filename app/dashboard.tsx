import { Link } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { useSession } from "@/context/SessionContext";

const cards = [
  { label: "Trámites activos", value: "4", hint: "2 en revisión" },
  { label: "Alertas ciudadanas", value: "6", hint: "3 nuevas hoy" },
  { label: "Tiempo promedio", value: "7 días", hint: "Sin retrasos" },
];

export default function DashboardScreen() {
  const { user } = useSession();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.eyebrow}>Panel inteligente</Text>
      <View style={styles.heroCard}>
        <Text style={styles.heroLabel}>Bienvenido</Text>
        <Text style={styles.heroTitle}>
          Hola, {user?.nombre || "ciudadano"}
        </Text>
        <Text style={styles.heroText}>
          Revisa tus trámites, alertas y próximos pasos desde un solo lugar.
        </Text>
      </View>
      <Text style={styles.title}>Resumen general</Text>
      <Text style={styles.subtitle}>
        Consulta el estado de tus trámites y accede rápidamente a servicios.
      </Text>

      <View style={styles.grid}>
        {cards.map((item) => (
          <View key={item.label} style={styles.card}>
            <Text style={styles.cardLabel}>{item.label}</Text>
            <Text style={styles.cardValue}>{item.value}</Text>
            <Text style={styles.cardHint}>{item.hint}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Resumen para {user?.correo || "tu cuenta"}
        </Text>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryText}>
            Tienes 4 trámites activos y 2 pendientes de revisión.
          </Text>
          <Text style={styles.summaryText}>
            Tu próximo seguimiento está programado para hoy.
          </Text>
        </View>
        <Text style={styles.sectionTitle}>Accesos rápidos</Text>
        <Link href="/tramites" style={styles.linkCard}>
          <Text style={styles.linkTitle}>Ver trámites</Text>
          <Text style={styles.linkDesc}>
            Revisa el estado de tus solicitudes y documentos.
          </Text>
        </Link>
        <Link href="/perfil" style={styles.linkCard}>
          <Text style={styles.linkTitle}>Mi perfil</Text>
          <Text style={styles.linkDesc}>
            Actualiza tus datos y preferencias del ciudadano.
          </Text>
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#edf4ff" },
  container: { padding: 20, paddingBottom: 36 },
  heroCard: {
    backgroundColor: "#1e40af",
    borderRadius: 24,
    padding: 16,
    marginTop: 10,
    marginBottom: 12,
    shadowColor: "#1e3a8a",
    shadowOpacity: 0.16,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  heroLabel: {
    color: "#bfdbfe",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 1.6,
    fontWeight: "700",
  },
  heroTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 4,
  },
  heroText: {
    color: "#dbeafe",
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  eyebrow: {
    color: "#2563eb",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    fontSize: 11,
    fontWeight: "700",
  },
  title: { fontSize: 28, fontWeight: "800", color: "#162033", marginTop: 6 },
  subtitle: { color: "#5b6b85", fontSize: 14, lineHeight: 20, marginTop: 8 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 18,
  },
  card: {
    width: "48%",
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
  cardLabel: { color: "#5b6b85", fontSize: 12 },
  cardValue: {
    fontSize: 26,
    fontWeight: "800",
    color: "#162033",
    marginTop: 6,
  },
  cardHint: { color: "#2563eb", fontSize: 12, marginTop: 4 },
  section: { marginTop: 10 },
  summaryBox: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#0f172a",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryText: { color: "#334155", fontSize: 13, lineHeight: 18, marginTop: 4 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#162033",
    marginBottom: 8,
  },
  linkCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#0f172a",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  linkTitle: { color: "#162033", fontSize: 16, fontWeight: "700" },
  linkDesc: { color: "#5b6b85", fontSize: 13, marginTop: 4 },
});
