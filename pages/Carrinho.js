import React from 'react';

// Importa os componentes que serão utilizados na tela.
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

// Cria a tela Carrinho e recebe informações através de props.
export default function Carrinho(props) {

  // Soma o preço de todos os jogos que estão no carrinho.
  const total = props.carrinho.reduce(
    (soma, jogo) => soma + jogo.preco,
    0
  );

  // Cria uma função para formatar os preços em reais.
  function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  // Retorna o conteúdo que será mostrado na tela.
  return (
    <ScrollView>

      {/* Título da tela */}
      <Text style={estilos.titulo}>
        Meu Carrinho 🛒
      </Text>

      {/* Verifica se o carrinho está vazio. */}
      {props.carrinho.length === 0 ? (

        <Text style={estilos.mensagem}>
          Seu carrinho está vazio.
        </Text>

      ) : (

        // Se tiver jogos, mostra cada um deles.
        props.carrinho.map(jogo => (

          <View key={jogo.id} style={estilos.card}>

            {/* Mostra o nome do jogo. */}
            <Text style={estilos.nome}>
              {jogo.nome}
            </Text>

            {/* Mostra o preço formatado. */}
            <Text style={estilos.preco}>
              {formatarPreco(jogo.preco)}
            </Text>

            {/* Botão para remover o jogo. */}
            <TouchableOpacity
              style={estilos.botao}
              onPress={() => props.remover(jogo.id)}
            >
              <Text style={estilos.textoBotao}>
                Remover
              </Text>
            </TouchableOpacity>

          </View>

        ))

      )}

      {/* Área que mostra o valor total. */}
      <View style={estilos.total}>
        <Text style={estilos.totalTexto}>
          Total: {formatarPreco(total)}
        </Text>
      </View>

    </ScrollView>
  );
}

// Define a aparência dos elementos da tela.
const estilos = StyleSheet.create({

  titulo: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 20
  },

  mensagem: {
    color: '#AAB8CC',
    textAlign: 'center',
    marginTop: 25
  },

  card: {
    backgroundColor: '#1C2B42',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12
  },

  nome: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold'
  },

  preco: {
    color: '#55D99B',
    fontWeight: 'bold',
    marginTop: 8
  },

  botao: {
    backgroundColor: '#B83D4B',
    padding: 10,
    borderRadius: 7,
    marginTop: 12,
    alignItems: 'center'
  },

  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  total: {
    backgroundColor: '#244B83',
    padding: 18,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 20
  },

  totalTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 19,
    textAlign: 'center'
  }

});
