import {
    getUser as getStoredUser,
    saveUser as saveStoredUser,
    SessionUser,
} from "@/services/session";
import React, { createContext, useContext, useEffect, useState } from "react";

interface SessionContextType {
  user: SessionUser | null;
  setUser: (user: SessionUser | null) => void;
  logout: () => Promise<void>;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restaurar sesión al cargar la app
  useEffect(() => {
    let mounted = true;

    getStoredUser()
      .then((storedUser) => {
        if (mounted) {
          setUser(storedUser);
        }
      })
      .catch(() => {
        // AsyncStorage no disponible
      })
      .finally(() => {
        if (mounted) {
          setIsLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const handleSetUser = async (newUser: SessionUser | null) => {
    setUser(newUser);
    if (newUser) {
      // También intenta guardar en AsyncStorage (puede fallar en Expo Go)
      await saveStoredUser(newUser).catch(() => {
        // Ignorar si AsyncStorage no funciona
      });
    }
  };

  const logout = async () => {
    setUser(null);
    const { clearUser } = await import("@/services/session");
    await clearUser().catch(() => {
      // Ignorar si AsyncStorage no funciona
    });
  };

  return (
    <SessionContext.Provider value={{ user, setUser: handleSetUser, logout }}>
      {!isLoading && children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession debe usarse dentro de SessionProvider");
  }
  return context;
}
