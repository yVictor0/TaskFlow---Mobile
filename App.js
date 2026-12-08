import { StatusBar } from "expo-status-bar";

import { SafeAreaProvider } from "react-native-safe-area-context";

import Login from "./src/pages/Login/Login";

export default function App() {
  return (
    <SafeAreaProvider>
      <Login />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
