import React from 'react';
import { Text, View } from 'react-native';
import Card from '../components/Card';
import Button from '../components/Button';
import { styles } from '../styles/appStyles';

type Props = {
  onMatemagica: () => void;
  onTypeBlaster: () => void;
  onSapoCacaRimas: () => void;
};

export default function GamesScreen({ onMatemagica, onTypeBlaster, onSapoCacaRimas }: Props) {
  return (
    <>
      <Card style={styles.cardTop}>
        <Text style={styles.resultTitle}>🎮 Jogos Educativos</Text>
        <Text style={styles.resultText}>Escolha um jogo para praticar de forma dinâmica:</Text>

        <Card style={[styles.gameCardItem, styles.gameCardMagic]}>
          <View style={styles.gameBadge}>
            <Text style={styles.gameBadgeText}>Magia & Matemática</Text>
          </View>
          <Text style={styles.gameCardTitle}>✨ Matemágica</Text>
          <Text style={styles.gameEmojis}>🧙‍♂️ ⚔️ 🔮</Text>
          <Text style={styles.gameCardDesc}>
            Defesa de torre com operações matemáticas, desafios mágicos e muito foco!
          </Text>
          <Button style={styles.gameButtonMagic} onPress={onMatemagica}>
            Jogar Matemágica
          </Button>
        </Card>

        <Card style={[styles.gameCardItem, styles.gameCardArcade]}>
          <View style={styles.gameBadge}>
            <Text style={styles.gameBadgeText}>Digitação no Espaço</Text>
          </View>
          <Text style={styles.gameCardTitle}>🚀 Type Blaster</Text>
          <Text style={styles.gameEmojis}>🛸 👾 🚀</Text>
          <Text style={styles.gameCardDesc}>
            Voos rápidos, aliens travessos e digitação em ritmo de arcade espacial!
          </Text>
          <Button style={styles.gameButtonArcade} onPress={onTypeBlaster}>
            Jogar Type Blaster
          </Button>
        </Card>

        <Card style={[styles.gameCardItem, styles.gameCardFrog]}>
          <View style={styles.gameBadge}>
            <Text style={styles.gameBadgeText}>Rimas & Vocabulário</Text>
          </View>
          <Text style={styles.gameCardTitle}>🐸 Sapo Caça-Rimas</Text>
          <Text style={styles.gameEmojis}>🪷 🪰 🎵</Text>
          <Text style={styles.gameCardDesc}>
            Ajude o sapo a encontrar as palavras certas em desafios de rimas e vocabulário!
          </Text>
          <Button
            style={styles.gameButtonFrog}
            textStyle={styles.gameButtonFrogText}
            onPress={onSapoCacaRimas}
          >
            Jogar Sapo Caça-Rimas
          </Button>
        </Card>
      </Card>
    </>
  );
}
