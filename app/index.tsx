import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

import { useSession } from "@/context/SessionContext";

export default function IndexScreen() {
  const router = useRouter();
  const { user } = useSession();

  useEffect(() => {
    if (user?.correo) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [user, router]);

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#eff5ff",
      }}
    >
      <ActivityIndicator size="large" color="#2563eb" />
    </View>
  );
}
