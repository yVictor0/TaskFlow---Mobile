import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '../../../context/AuthContext';

export default function Perfil() {
  const { usuario, logout } = useAuth();
  const router = useRouter();
  
  const inicial = usuario?.nome ? usuario.nome.charAt(0).toUpperCase() : 'U';
  
  
  
  async function handleLogout() {
    await logout();
    router.replace('/pages/Login');
  }
  return (
    <SafeAreaView style={styles.tela} edges={['top']}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        {/* Cabeçalho da Página */}
        <View style={styles.cabecalho}>
          <Text style={styles.titulo}>Meu Perfil</Text>
          <Text style={styles.subtitulo}>
            Gerencie as informações da sua conta.
          </Text>
        </View>

        {/* Destaque do Usuário (Avatar + Nome) */}
        <View style={styles.perfilTopo}>
          <View style={styles.avatar}>
            <Text style={styles.textoAvatar}>{inicial}</Text>
          </View>
          <View style={styles.infoTopo}>
            <Text style={styles.nomeDestaque}>
              {usuario?.nome || 'Usuário'}
            </Text>
            <Text style={styles.emailDestaque}>
              {usuario?.email || 'E-mail não informado'}
            </Text>
          </View>
        </View>

        {/* Card de Dados Pessoais */}
        <View style={styles.card}>
          <Text style={styles.tituloCard}>Dados da Conta</Text>

          <View style={styles.campo}>
            <Text style={styles.rotulo}>Nome completo</Text>
            <Text style={styles.valor}>{usuario?.nome || '-'}</Text>
          </View>

          <View style={styles.divisor} />

          <View style={styles.campo}>
            <Text style={styles.rotulo}>E-mail</Text>
            <Text style={styles.valor}>{usuario?.email || '-'}</Text>
          </View>
        </View>

        {/* Botão de Sair */}
        <Pressable
          onPress={handleLogout}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botaoSair,
            pressed && styles.botaoSairPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Sair da conta</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  conteudo: {
    padding: 20,
    gap: 16,
  },
  cabecalho: {
    gap: 4,
    marginBottom: 4,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  subtitulo: {
    fontSize: 15,
    color: '#64748B',
  },
  perfilTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 16,
    gap: 14,
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1B5E9A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoAvatar: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  infoTopo: {
    flex: 1,
    gap: 2,
  },
  nomeDestaque: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  emailDestaque: {
    fontSize: 14,
    color: '#64748B',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 18,
    gap: 12,
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  tituloCard: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B5E9A',
    marginBottom: 4,
  },
  campo: {
    gap: 4,
  },
  rotulo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#64748B',
    textTransform: 'uppercase',
  },
  valor: {
    fontSize: 16,
    color: '#1E293B',
  },
  divisor: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  botaoSair: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  botaoSairPressionado: {
    backgroundColor: '#FEE2E2',
  },
  textoBotao: {
    color: '#B91C1C',
    fontSize: 16,
    fontWeight: 'bold',
  },
});