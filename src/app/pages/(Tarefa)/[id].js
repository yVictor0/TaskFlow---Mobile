// src/app/(tarefa)/[id].js
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import api, { mensagensDeErro } from "../../../interceptor/api";

export default function DetalheTarefa() {
  const { id, dadosTarefa } = useLocalSearchParams();
  const router = useRouter();

  const tarefaInicial = dadosTarefa ? JSON.parse(dadosTarefa) : null;

  const [tarefa, setTarefa] = useState(tarefaInicial);
  const [carregando, setCarregando] = useState(!tarefaInicial);
  const [erro, setErro] = useState("");
  const nomePrioridade = tarefa?.prioridade_nome || tarefa?.prioridade;

  const carregarTarefa = useCallback(async () => {
    if (!id) return;

    // Só mostra o spinner se não tiver vindo dados da tela anterior
    if (!tarefaInicial) {
      setCarregando(true);
    }
    setErro("");

    try {
      const resposta = await api.get(`/tarefas/${id}`);
      setTarefa(resposta.data);
    } catch (e) {
      // Só exibe erro na tela se também não tiver os dados recebidos pelo card
      if (!tarefaInicial) {
        setErro(mensagensDeErro(e).join("\n"));
      }
    } finally {
      setCarregando(false);
    }
  }, [id, dadosTarefa]);

  useEffect(() => {
    carregarTarefa();
  }, [carregarTarefa]);

  function voltarParaLista() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/pages/Tarefas");
    }
  }

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        {carregando && (
          <View style={styles.centralizado}>
            <ActivityIndicator size="large" color="#1B5E9A" />
            <Text style={styles.textoCarregando}>Carregando detalhes...</Text>
          </View>
        )}

        {!carregando && erro !== "" && tarefa === null && (
          <View style={styles.cardErro}>
            <Text style={styles.erro}>{erro}</Text>
            <Pressable onPress={carregarTarefa} style={styles.botaoTentar}>
              <Text style={styles.textoTentar}>Tentar novamente</Text>
            </Pressable>
          </View>
        )}

        {tarefa !== null && (
          <View style={styles.card}>
            {/* Faixa superior com a cor da prioridade */}
            <View
              style={[
                styles.faixaTopo,
                { backgroundColor: tarefa.prioridade_cor || "#1B5E9A" },
              ]}
            />

            <View style={styles.corpoCard}>
              {/* Etiqueta de Situação */}
              <View style={styles.topoCard}>
                <View
                  style={[
                    styles.badge,
                    tarefa.concluida_em
                      ? styles.badgeConcluida
                      : styles.badgePendente,
                  ]}
                >
                  <Text
                    style={[
                      styles.textoBadge,
                      tarefa.concluida_em
                        ? styles.textoConcluida
                        : styles.textoPendente,
                    ]}
                  >
                    {tarefa.coluna}
                  </Text>
                </View>
              </View>

              <Text style={styles.titulo}>{tarefa.texto}</Text>

              <View style={styles.divisor} />

              <View style={styles.linhaInfo}>
                <Text style={styles.rotulo}>Prioridade</Text>
                <Text
                  style={[
                    styles.valorDestaque,
                    { color: tarefa.prioridade_cor || "#1E293B" },
                  ]}
                >
                  ● {nomePrioridade}
                </Text>
              </View>

              <View style={styles.divisor} />

              <View style={styles.linhaInfo}>
                <Text style={styles.rotulo}>Projeto</Text>
                <Text style={styles.valor}>
                  {tarefa.projeto || "Sem projeto"}
                </Text>
              </View>

              <View style={styles.divisor} />

              <View style={styles.linhaInfo}>
                <Text style={styles.rotulo}>Responsável</Text>
                <Text style={styles.valor}>
                  {tarefa.usuario || "Não atribuído"}
                </Text>
              </View>

              {tarefa.concluida_em && (
                <>
                  <View style={styles.divisor} />
                  <View style={styles.linhaInfo}>
                    <Text style={styles.rotulo}>Concluída em</Text>
                    <Text style={styles.valor}>{tarefa.concluida_em}</Text>
                  </View>
                </>
              )}
            </View>
          </View>
        )}

        <Pressable
          onPress={voltarParaLista}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botaoVoltar,
            pressed && styles.botaoVoltarPressionado,
          ]}
        >
          <Text style={styles.textoVoltar}>Voltar para a lista</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  conteudo: {
    padding: 20,
    gap: 16,
  },
  centralizado: {
    paddingVertical: 40,
    alignItems: "center",
    gap: 10,
  },
  textoCarregando: {
    color: "#64748B",
    fontSize: 14,
  },
  cardErro: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 12,
    padding: 16,
    gap: 12,
    alignItems: "flex-start",
  },
  erro: {
    color: "#B91C1C",
    fontSize: 14,
  },
  botaoTentar: {
    backgroundColor: "#B91C1C",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  textoTentar: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  faixaTopo: {
    height: 6,
    width: "100%",
  },
  corpoCard: {
    padding: 20,
    gap: 12,
  },
  topoCard: {
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeConcluida: {
    backgroundColor: "#DCFCE7",
  },
  badgePendente: {
    backgroundColor: "#FEF3C7",
  },
  textoBadge: {
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  textoConcluida: {
    color: "#15803D",
  },
  textoPendente: {
    color: "#B45309",
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0F172A",
    lineHeight: 28,
  },
  divisor: {
    height: 1,
    backgroundColor: "#F1F5F9",
  },
  linhaInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  rotulo: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#64748B",
    textTransform: "uppercase",
  },
  valor: {
    fontSize: 15,
    color: "#1E293B",
    flexShrink: 1,
    textAlign: "right",
  },
  valorDestaque: {
    fontSize: 15,
    fontWeight: "bold",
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