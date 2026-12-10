import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import api, { mensagensDeErro } from "../../interceptor/api";

export default function DetalheTarefa() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [tarefa, setTarefa] = useState(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarTarefa() {
      try {
        const resposta = await api.get(`/tarefas/${id}`);
        setTarefa(resposta.data);
      } catch (e) {
        setErro(mensagensDeErro(e).join("\n"));
      }
    }

    carregarTarefa();
  }, [id]);

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <View style={styles.conteudo}>
        {tarefa === null && erro === "" && (
          <ActivityIndicator size="large" color="#1B5E9A" />
        )}

        {erro !== "" && <Text style={styles.erro}>{erro}</Text>}

        {tarefa !== null && (
          <View style={styles.card}>
            <Text style={styles.titulo}>{tarefa.texto}</Text>

            <Text style={styles.rotulo}>Prioridade</Text>
            <Text style={[styles.valor, { color: tarefa.prioridade_cor }]}>
              ● {tarefa.prioridade}
            </Text>

            <Text style={styles.rotulo}>Projeto</Text>
            <Text style={styles.valor}>{tarefa.projeto}</Text>

            <Text style={styles.rotulo}>Responsável</Text>
            <Text style={styles.valor}>{tarefa.usuario}</Text>

            <Text style={styles.rotulo}>Situação</Text>
            <Text style={styles.valor}>
              {tarefa.concluida_em ? "Concluída" : "Pendente"}
            </Text>
          </View>
        )}

        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botaoVoltar,
            pressed && styles.botaoVoltarPressionado,
          ]}
        >
          <Text style={styles.textoVoltar}>Voltar para a lista</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  conteudo: {
    padding: 16,
    gap: 16,
  },
  erro: {
    color: "#B91C1C",
    fontSize: 14,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    padding: 20,
    gap: 6,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 8,
  },
  rotulo: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#64748B",
    textTransform: "uppercase",
    marginTop: 8,
  },
  valor: {
    fontSize: 16,
    color: "#1E293B",
  },
  botaoVoltar: {
    backgroundColor: "#1B5E9A",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  botaoVoltarPressionado: {
    opacity: 0.85,
  },
  textoVoltar: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});