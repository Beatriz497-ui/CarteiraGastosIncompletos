import { View, StyleSheet} from 'react-native'
import { router } from 'expo-router'
import GastoForm from '../src/components/GastoForm'
import { buscarGastos, salvarGastos } from '../src/storage/gastoStorage'
import { enviarGasto } from '../src/services/gastoService'

export default function Cadastro() {
  async function salvar(gasto) {
    try {
      
      const lista = await buscarGastos()

    
      lista.push(gasto)

      await salvarGastos(lista)

      await enviarGasto(gasto)
    } catch (error) {
      console.log("Erro ao processar salvamento:", error)
    } finally {

      router.back()
    }
  }

  return (
    <View style={styles.container}>
      <GastoForm onSalvar={salvar} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,    
    padding: 24,
    backgroundColor: '#d4e4eb', // Fundo cinza claro
  },
  header: {
    marginTop: 40,
    marginBottom: 25,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 5,
  },
  subtitulo: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
  formCard: {
    backgroundColor: '#fff', // Envolve o formulário num "card" branco
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3, 
  }
})