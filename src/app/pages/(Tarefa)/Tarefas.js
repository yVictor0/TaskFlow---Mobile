// src/app/index.js
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import api, { mensagensDeErro } from "../../../interceptor/api";
import CartaoTarefa from "../../../components/CartaoTarefa/CartaoTarefa";

export default function Tarefa() {
  const router = useRouter();
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [atualizando, setAtualizando] = useState(false);

  async function carregandoTarefas() {
    try {
      setErro("");
      const resposta = await api.get("/tarefas");
      setTarefas(resposta.data);
    } catch (e) {
      setErro(mensagensDeErro(e).join("\n"));
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }

  useEffect(() => {
    carregandoTarefas();
  }, []);

  function atualizar() {
    setAtualizando(true);
    carregandoTarefas();
  }

  function tentarDeNovo() {
    setCarregando(true);
    carregandoTarefas();
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#1B5E9A" />
        <Text style={styles.textoCarregando}>Carregando tarefas...</Text>
      </View>
    );
  }

  if (erro !== "") {
    return (
      <View style={styles.centro}>
        <View style={styles.caixaErro}>
          <Text style={styles.erro}>{erro}</Text>
        </View>

        <Pressable
          onPress={tentarDeNovo}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Tentar de novo</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.tela} edges={["top"]}>
      <FlatList
        data={tarefas}
        keyExtractor={(tarefa) => String(tarefa.id)}
        renderItem={({ item }) => (
          <CartaoTarefa
            tarefa={item}
            onPress={() =>
              router.push({
                pathname: "/pages/[id]",
                params: {
                  id: item.id,
                  texto: item.texto,
                  dadosTarefa: JSON.stringify(item),
                },
              })
            }
          />
        )}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <View style={styles.cabecalho}>
            <Text style={styles.titulo}>Minhas Tarefas</Text>
            <Text style={styles.resumo}>
              Você tem {tarefas.length} tarefa(s)
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.caixaVazia}>
            <Text style={styles.tituloVazio}>Tudo limpo por aqui!</Text>
            <Text style={styles.vazio}>
              Nenhuma tarefa encontrada. Puxe para baixo para atualizar.
            </Text>
          </View>
        }
        refreshing={atualizando}
        onRefresh={atualizar}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  centro: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    padding: 24,
    gap: 14,
  },
  textoCarregando: {
    fontSize: 15,
    color: "#64748B",
  },
  caixaErro: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 12,
    padding: 16,
    width: "100%",
  },
  erro: {
    color: "#B91C1C",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
  botao: {
    backgroundColor: "#1B5E9A",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  botaoPressionado: {
    opacity: 0.85,
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  lista: {
    padding: 20,
    paddingBottom: 32,
  },
  cabecalho: {
    marginBottom: 16,
    gap: 4,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0F172A",
  },
  resumo: {
    fontSize: 15,
    color: "#64748B",
  },
  caixaVazia: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    padding: 24,
    alignItems: "center",
    marginTop: 12,
    gap: 6,
  },
  tituloVazio: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#1E293B",
  },
  vazio: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 20,
  },
});
