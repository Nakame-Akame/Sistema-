import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import React, { useEffect, useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { getUser, type SessionUser } from "@/services/session";

const tramites = [
  {
    nombre: "Licencia de funcionamiento",
    estado: "En revisión",
    fecha: "15 jun 2026",
    badge: "Pendiente",
  },
  {
    nombre: "Permiso de construcción",
    estado: "Aprobado",
    fecha: "10 jun 2026",
    badge: "Listo",
  },
  {
    nombre: "Certificado de residencia",
    estado: "En espera de documentos",
    fecha: "09 jun 2026",
    badge: "Requiere acción",
  },
];

export default function TramitesScreen() {
  const [user, setUser] = useState<SessionUser | null>(null);

  const handleDownloadPdf = async (item: (typeof tramites)[number]) => {
    try {
      const html = `
        <html>
          <body style="font-family: Arial, sans-serif; padding: 24px; color: #162033;">
            <h2 style="color:#2563eb; margin-bottom: 8px;">Yau SmartGov</h2>
            <h3 style="margin-top: 0;">Resumen de trámite</h3>
            <p><strong>Trámite:</strong> ${item.nombre}</p>
            <p><strong>Estado:</strong> ${item.estado}</p>
            <p><strong>Fecha:</strong> ${item.fecha}</p>
            <p><strong>Estatus:</strong> ${item.badge}</p>
            <p><strong>Usuario:</strong> ${user?.correo || "Sin sesión"}</p>
            <p style="font-size: 12px; color: #5b6b85;">Documento generado desde la app Yau SmartGov.</p>
          </body>
        </html>`;

      const { uri } = await Print.printToFileAsync({ html });
      await Sharing.shareAsync(uri, {
        mimeType: "application/pdf",
        dialogTitle: `Descargar ${item.nombre}`,
      });

      Alert.alert("Descarga lista", "Tu trámite se descargó como PDF.");
    } catch (error) {
      console.error(error);
      Alert.alert("No se pudo descargar", "Intenta de nuevo más tarde.");
    }
  };

  useEffect(() => {
    let mounted = true;

    getUser().then((storedUser) => {
      if (mounted) {
        setUser(storedUser);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.eyebrow}>Trámites</Text>
      <Text style={styles.title}>Seguimiento ciudadano</Text>
      <Text style={styles.subtitleSmall}>
        Usuario: {user?.correo || "Sin sesión"}
      </Text>
      <Text style={styles.subtitle}>
        Consulta el estatus de cada solicitud y los próximos pasos.
      </Text>

      {tramites.map((item) => (
        <View key={item.nombre} style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardTitle}>{item.nombre}</Text>
            <Text style={styles.badge}>{item.badge}</Text>
          </View>
          <Text style={styles.cardState}>{item.estado}</Text>
          <Text style={styles.cardDate}>Actualizado: {item.fecha}</Text>
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.downloadButton}
            onPress={() => handleDownloadPdf(item)}
          >
            <Text style={styles.downloadText}>Descargar PDF</Text>
          </TouchableOpacity>
        </View>
      ))}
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
    marginBottom: 8,
  },
  subtitleSmall: {
    color: "#2563eb",
    fontSize: 12,
    marginBottom: 12,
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
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    color: "#162033",
    fontSize: 16,
    fontWeight: "700",
    flex: 1,
    marginRight: 10,
  },
  badge: {
    color: "#2563eb",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  cardState: { color: "#5b6b85", fontSize: 13, marginTop: 6 },
  cardDate: { color: "#6b7280", fontSize: 12, marginTop: 4 },
  downloadButton: {
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: "#2563eb",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  downloadText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
});
