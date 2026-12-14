import React from 'react';

// Importa elementos que serão utilizados na tela
import {
  View,       // Cria áreas para organizar elementos
  Text,       // Mostra textos na tela
  ScrollView, // Permite rolar a página
  StyleSheet  // Organiza os estilos visuais
} from 'react-native';

// Importa os arquivos dos jogos
import BrawlStars from '../jogos/BrawlStars';
import Fortnite from '../jogos/Fortnite';
import Minecraft from '../jogos/Minecraft';

// Cria a página inicial do NexPlay
export default function Home(props) {

  // Cria uma lista com três jogos em destaque
  const destaques = [BrawlStars, Fortnite, Minecraft];

  // Retorna tudo que aparecerá na tela
  return (
    // Permite rolar a página para baixo
    <ScrollView>

      {/* Título de boas-vindas */}
      <Text style={estilos.titulo}>
        Bem-vindo ao NexPlay!
      </Text>

      {/* Texto que aparece abaixo do título */}
      <Text style={estilos.subtitulo}>
        Seu próximo jogo está aqui.
      </Text>

      {/* Cria o banner de divulgação */}
      <View style={estilos.banner}>

        {/* Título do banner */}
        <Text style={estilos.bannerTitulo}>
          EXPLORE NOVOS MUNDOS
        </Text>

        {/* Texto complementar do banner */}
        <Text style={estilos.bannerTexto}>
          Encontre seus jogos favoritos!
        </Text>

      </View>

      {/* Título da seção de jogos */}
      <Text style={estilos.secao}>
        Jogos em destaque
      </Text>

      {/* Percorre a lista e mostra cada jogo */}
      {destaques.map(jogo => (

        // Cria um cartão para cada jogo
        <props.CardJogo

          // Identifica cada cartão pelo ID do jogo
          key={jogo.id}

          // Envia as informações do jogo
          jogo={jogo}

          // Envia as outras propriedades recebidas
          {...props}

        />

      ))}

    </ScrollView>
  );
}

// Cria os estilos visuais da página
const estilos = StyleSheet.create({

  // Estilo do título principal
  titulo: {
    color: '#FFFFFF',       // Cor branca
    fontSize: 23,           // Tamanho da letra
    fontWeight: 'bold',     // Texto em negrito
    marginTop: 10           // Espaço acima do título
  },

  // Estilo do subtítulo
  subtitulo: {
    color: '#AAB8CC',       // Cor azul acinzentada
    marginTop: 5,           // Espaço acima
    marginBottom: 20        // Espaço abaixo
  },

  // Estilo do banner
  banner: {
    backgroundColor: '#244B83', // Fundo azul
    padding: 22,                // Espaço interno
    borderRadius: 12,           // Bordas arredondadas
    marginBottom: 25            // Espaço abaixo
  },

  // Estilo do título do banner
  bannerTitulo: {
    color: '#FFFFFF',       // Cor branca
    fontSize: 20,           // Tamanho da letra
    fontWeight: 'bold'      // Texto em negrito
  },

  // Estilo do texto do banner
  bannerTexto: {
    color: '#D5E4FA',       // Cor azul clara
    marginTop: 8            // Espaço acima
  },

  // Estilo do título da seção
  secao: {
    color: '#FFFFFF',       // Cor branca
    fontSize: 19,           // Tamanho da letra
    fontWeight: 'bold',     // Texto em negrito
    marginBottom: 15        // Espaço abaixo
  }

});
