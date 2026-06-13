import axios from "axios";
import Constants from "expo-constants";
import { Platform } from "react-native";

const getBaseURL = () => {
  // Android emulator usa 10.0.2.2 para referirse a la máquina host
  if (Platform.OS === "android") {
    return "http://10.0.2.2:5000";
  }

  // Web usa localhost
  if (Platform.OS === "web") {
    return "http://127.0.0.1:5000";
  }

  // Para iOS/Android nativo con Expo Go: obtén la IP del debuggerHost
  const hostUri = Constants.expoConfig?.hostUri;
  const debuggerHost =
    typeof Constants.manifest === "object" && Constants.manifest?.debuggerHost
      ? Constants.manifest.debuggerHost
      : null;

  let host = hostUri || debuggerHost;

  if (host) {
    // Extrae solo la IP/dominio (sin puerto)
    const hostOnly = host.split(":")[0];
    if (hostOnly && hostOnly !== "localhost" && hostOnly !== "127.0.0.1") {
      return `http://${hostOnly}:5000`;
    }
  }

  // Fallback final
  return "http://127.0.0.1:5000";
};

const baseURL = getBaseURL();

export default axios.create({
  baseURL,
  timeout: 10000,
});
