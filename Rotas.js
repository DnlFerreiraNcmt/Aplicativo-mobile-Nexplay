import React from 'react';

// Importa os componentes que serão utilizados.
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

// Importa as telas do aplicativo.
import Home from './pages/Home';
import Jogos from './pages/Jogos';
import Favoritos from './pages/Favoritos';
import Carrinho from './pages/Carrinho';
import Sobre from './pages/Sobre';

// CARTÃO DOS JOGOS
// Componente responsável por mostrar as informações de cada jogo.
function CardJogo(props) {

  // Guarda os dados do jogo recebido.
  const jogo = props.jogo;

  // Verifica se esse jogo já está nos favoritos.
  const favorito = props.favoritos.some(
    item => item.id === jogo.id
  );

  // Função que mostra o preço do jogo.
  function preco() {

    // Se o preço for zero, mostra "Grátis".
    if (jogo.preco === 0) return 'Grátis';

    // Caso contrário, formata o preço em reais.
    return jogo.preco.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  // Retorna o cartão visual do jogo.
  return (
    <View style={estilos.card}>

      {/* Imagem do jogo */}
      <Image
        source={jogo.imagem}
        style={estilos.imagem}
        resizeMode="cover"
      />

      {/* Área com as informações do jogo */}
      <View style={estilos.info}>

        <Text style={estilos.nome}>
          {jogo.nome}
        </Text>

        <Text style={estilos.categoria}>
          {jogo.categoria}
        </Text>

        <Text style={estilos.preco}>
          {preco()}
        </Text>

        {/* Área dos botões */}
        <View style={estilos.botoes}>

          {/* Botão para adicionar ao carrinho */}
          <TouchableOpacity
            style={estilos.comprar}
            onPress={() => props.adicionar(jogo)}
          >
            <Text style={estilos.textoBotao}>
              + Carrinho
            </Text>
          </TouchableOpacity>

          {/* Botão para adicionar ou retirar dos favoritos */}
          <TouchableOpacity
            style={estilos.favoritar}
            onPress={() => props.alternar(jogo)}
          >
            <Text style={estilos.coracao}>
              {favorito ? '❤️' : '🤍'}
            </Text>
          </TouchableOpacity>

        </View>

      </View>
    </View>
  );
}

// CONTROLAR AS TELAS
// Esse componente escolhe qual página será exibida.
export default function Rotas(props) {

  // Organiza as informações que serão enviadas às telas.
  const propriedades = {
    favoritos: props.favoritos,
    carrinho: props.carrinho,
    adicionar: props.adicionar,
    alternar: props.alternar,
    remover: props.remover,
    CardJogo: CardJogo
  };

  // Verifica qual tela foi selecionada.
  switch (props.tela) {

    case 'Home':
      return <Home {...propriedades} />;

    case 'Jogos':
      return <Jogos {...propriedades} />;

    case 'Favoritos':
      return <Favoritos {...propriedades} />;

    case 'Carrinho':
      return <Carrinho {...propriedades} />;

    case 'Sobre':
      return <Sobre />;

    // Se não encontrar uma tela correspondente,
    // mostra a página Home.
    default:
      return <Home {...propriedades} />;
  }
}

// Define os estilos visuais dos cartões de jogos.
const estilos = StyleSheet.create({

  card: {
    backgroundColor: '#1C2B42',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden'
  },

  imagem: {
    width: '100%',
    height: 170,
    backgroundColor: '#26364B'
  },

  info: {
    padding: 13
  },

  nome: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold'
  },

  categoria: {
    color: '#AAB8CC',
    marginTop: 5
  },

  preco: {
    color: '#55D99B',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 9
  },

  botoes: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12
  },

  comprar: {
    backgroundColor: '#3478D4',
    padding: 11,
    borderRadius: 7,
    flex: 1,
    alignItems: 'center'
  },

  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  favoritar: {
    backgroundColor: '#293A54',
    padding: 8,
    borderRadius: 7,
    marginLeft: 10
  },

  coracao: {
    fontSize: 20
  }

});
