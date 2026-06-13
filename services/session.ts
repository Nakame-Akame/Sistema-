import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY = "smartgov_user";

export type SessionUser = {
  nombre?: string;
  correo?: string;
};

export async function saveUser(user: SessionUser) {
  try {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (e) {
    // AsyncStorage puede no estar disponible en Expo Go, ignorar
    console.log("[Session] AsyncStorage no disponible, sesión no persistida");
  }
}

export async function getUser(): Promise<SessionUser | null> {
  try {
    const raw = await AsyncStorage.getItem(USER_KEY);

    if (!raw) {
      return null;
    }

    return JSON.parse(raw) as SessionUser;
  } catch (e) {
    // AsyncStorage puede no estar disponible, retornar null
    console.log("[Session] No se pudo obtener usuario de almacenamiento");
    return null;
  }
}

export async function clearUser() {
  try {
    await AsyncStorage.removeItem(USER_KEY);
  } catch (e) {
    // Ignorar errores
    console.log("[Session] No se pudo limpiar sesión");
  }
}
