import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import api, { mensagensDeErro } from "../../../interceptor/api";
import { useAuth } from "../../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    if (email.trim() === "" || senha === "") {
      setErro("Preencha o e-mail e a senha.");
      return;
    }

    setErro("");
    setCarregando(true);

    try {
      const resposta = await api.post("/auth/login", {
        email: email.trim(),
        senha,
      });

      const { token, usuario } = resposta.data;

      setEmail("");
      setSenha("");
      setMostrarSenha(false);

      await login(usuario, token);
      router.replace("/pages/Tarefas");
    } catch (e) {
      setErro(mensagensDeErro(e).join("\n"));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <SafeAreaView style={styles.tela}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.conteudo}
          keyboardShouldPersistTaps="handled"
        >
          {/* Cabeçalho da Marca */}
          <View style={styles.cabecalho}>
            <Text style={styles.titulo}>TaskFlow</Text>
            <Text style={styles.subtitulo}>
              Entre na sua conta para gerenciar suas tarefas
            </Text>
          </View>

          {/* Card do Formulário */}
          <View style={styles.card}>
            {erro !== "" && (
              <View style={styles.caixaErro}>
                <Text style={styles.textoErro}>{erro}</Text>
              </View>
            )}

            <View style={styles.grupoInput}>
              <Text style={styles.rotulo}>E-mail</Text>
              <TextInput
                style={styles.input}
                placeholder="seuemail@exemplo.com"
                placeholderTextColor="#94A3B8"
                value={email}
                onChangeText={(texto) => {
                  setEmail(texto.toLowerCase());
                  if (erro) setErro("");
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
              />
            </View>

            <View style={styles.grupoInput}>
              <Text style={styles.rotulo}>Senha</Text>
              <View style={styles.containerSenha}>
                <TextInput
                  style={styles.inputSenha}
                  placeholder="Digite sua senha"
                  placeholderTextColor="#94A3B8"
                  value={senha}
                  onChangeText={(texto) => {
                    setSenha(texto);
                    if (erro) setErro("");
                  }}
                  secureTextEntry={!mostrarSenha}
                  autoCapitalize="none"
                  autoCorrect={false}
                  textContentType="oneTimeCode"
                  importantForAutofill="no"
                />

                <Pressable
                  onPress={() => setMostrarSenha(!mostrarSenha)}
                  accessibilityRole="button"
                  hitSlop={10}
                  style={styles.botaoOlho}
                >
                  <Text style={styles.textoOlho}>
                    {mostrarSenha ? "Ocultar" : "Mostrar"}
                  </Text>
                </Pressable>
              </View>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={() => console.log("esquecer senhas")}
              hitSlop={10}
              style={styles.botaoEsqueci}
            >
              {({ pressed }) => (
                <Text
                  style={[
                    styles.textoEsqueci,
                    pressed && styles.textoLinkPressionado,
                  ]}
                >
                  Esqueci minha senha
                </Text>
              )}
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={entrar}
              disabled={carregando}
              style={({ pressed }) => [
                styles.botao,
                pressed && styles.botaoPressionado,
                carregando && styles.botaoDesabilitado,
              ]}
            >
              {carregando ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.textoBotao}>Entrar</Text>
              )}
            </Pressable>
          </View>

          {/* Rodapé para Criar Conta */}
          <View style={styles.rodape}>
            <Text style={styles.textoRodape}>Ainda não tem uma conta?</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/pages/Cadastrar")}
              hitSlop={10}
            >
              {({ pressed }) => (
                <Text
                  style={[
                    styles.textoCriarConta,
                    pressed && styles.textoLinkPressionado,
                  ]}
                >
                  Criar conta
                </Text>
              )}
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    gap: 20,
  },
  cabecalho: {
    alignItems: "center",
    gap: 6,
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1B5E9A",
  },
  subtitulo: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 16,
    padding: 20,
    gap: 14,
    elevation: 2,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  caixaErro: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 10,
    padding: 12,
  },
  textoErro: {
    color: "#B91C1C",
    fontSize: 14,
    textAlign: "center",
  },
  grupoInput: {
    gap: 6,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#334155",
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: "#0F172A",
    backgroundColor: "#F8FAFC",
  },
  containerSenha: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: "#F8FAFC",
  },
  inputSenha: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    fontSize: 16,
    color: "#0F172A",
    paddingRight: 8,
  },
  botaoOlho: {
    flexShrink: 0,
    paddingLeft: 8,
    paddingVertical: 8,
  },
  textoOlho: {
    color: "#1B5E9A",
    fontSize: 14,
    fontWeight: "600",
  },
  botaoEsqueci: {
    alignSelf: "flex-end",
    paddingVertical: 2,
  },
  textoEsqueci: {
    color: "#1B5E9A",
    fontSize: 14,
    fontWeight: "500",
  },
  botao: {
    backgroundColor: "#1B5E9A",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 4,
    alignItems: "center",
  },
  botaoPressionado: {
    opacity: 0.85,
  },
  botaoDesabilitado: {
    opacity: 0.6,
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  rodape: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  textoRodape: {
    fontSize: 14,
    color: "#64748B",
  },
  textoCriarConta: {
    color: "#1B5E9A",
    fontSize: 14,
    fontWeight: "bold",
  },
  textoLinkPressionado: {
    textDecorationLine: "underline",
    opacity: 0.7,
  },
});