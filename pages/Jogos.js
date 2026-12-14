import React from 'react';

// Importa os elementos que serão utilizados
import {
  Text,       // Mostra textos na tela
  ScrollView, // Permite rolar a página
  StyleSheet  // Organiza os estilos visuais
} from 'react-native';

// Importa os arquivos dos jogos
import BrawlStars from '../jogos/BrawlStars';
import Fortnite from '../jogos/Fortnite';
import GTA6 from '../jogos/GTA6';
import Minecraft from '../jogos/Minecraft';

// Importa mais três jogos
import TheLastOfUs from '../jogos/TheLastOfUs';
import AmorDoce from '../jogos/AmorDoce';
import FIFA from '../jogos/Fifa';

// Cria a página do catálogo de jogos
export default function Jogos(props) {

  // Cria uma lista com os sete jogos disponíveis
  const lista = [
    BrawlStars,
    Fortnite,
    GTA6,
    Minecraft,
    TheLastOfUs,
    AmorDoce,
    FIFA
  ];

  // Retorna o conteúdo que aparecerá na tela
  return (

    // Permite rolar a página para visualizar os jogos
    <ScrollView>

      {/* Título principal do catálogo */}
      <Text style={estilos.titulo}>
        Catálogo de Jogos
      </Text>

      {/* Texto abaixo do título */}
      <Text style={estilos.subtitulo}>
        Confira todos os jogos disponíveis.
      </Text>

      {/* Percorre a lista e apresenta os sete jogos */}
      {lista.map(jogo => (

        // Cria um cartão para cada jogo
        <props.CardJogo

          // Identifica cada cartão pelo ID do jogo
          key={jogo.id}

          // Envia os dados do jogo para o cartão
          jogo={jogo}

          // Repassa as outras propriedades recebidas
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
    marginTop: 10           // Espaço acima
  },

  // Estilo do subtítulo
  subtitulo: {
    color: '#AAB8CC',       // Cor azul acinzentada
    marginBottom: 20,       // Espaço abaixo
    marginTop: 5            // Espaço acima
  }

});
