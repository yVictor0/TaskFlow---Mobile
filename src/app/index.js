import { Redirect } from "expo-router";
import { useAuth } from "../context/AuthContext";

export default function Index() {
  const { logado } = useAuth();

  if (!logado) {
    return <Redirect href="/pages/Login" />;
  }

  return <Redirect href="/pages/Tarefas" />;
}