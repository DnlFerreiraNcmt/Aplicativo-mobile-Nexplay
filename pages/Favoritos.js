import React from 'react';

// Importa os elementos que serão utilizados
import {
  Text,       // Mostra textos na tela
  ScrollView, // Permite rolar a página
  StyleSheet  // Organiza os estilos visuais
} from 'react-native';

// Cria a página de favoritos
export default function Favoritos(props) {

  // Retorna o conteúdo que aparecerá na tela
  return (

    // Permite rolar a página
    <ScrollView>

      {/* Título da página de favoritos */}
      <Text style={estilos.titulo}>
        Meus Favoritos ❤️
      </Text>

      {/* Verifica se a lista de favoritos está vazia */}
      {props.favoritos.length === 0 ? (

        // Se estiver vazia, mostra esta mensagem
        <Text style={estilos.mensagem}>
          Você ainda não possui jogos favoritos.
        </Text>

      ) : (

        // Se tiver jogos, percorre a lista
        props.favoritos.map(jogo => (

          // Cria um cartão para cada jogo favorito
          <props.CardJogo

            // Identifica o cartão pelo ID do jogo
            key={jogo.id}

            // Envia os dados do jogo para o cartão
            jogo={jogo}

            // Repassa as outras propriedades recebidas
            {...props}

          />

        ))

      )}

    </ScrollView>
  );
}

// Cria os estilos visuais da página
const estilos = StyleSheet.create({

  // Estilo do título
  titulo: {
    color: '#FFFFFF',       // Cor branca
    fontSize: 23,           // Tamanho da letra
    fontWeight: 'bold',     // Texto em negrito
    marginTop: 10           // Espaço acima
  },

  // Estilo da mensagem de lista vazia
  mensagem: {
    color: '#AAB8CC',       // Cor azul acinzentada
    textAlign: 'center',    // Centraliza o texto
    marginTop: 30,          // Espaço acima
    fontSize: 15            // Tamanho da letra
  }

});
