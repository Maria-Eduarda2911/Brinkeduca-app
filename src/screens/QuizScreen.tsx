import React from 'react';
import { Text, View, Pressable } from 'react-native';
import Card from '../components/Card';
import Button from '../components/Button';
import { styles } from '../styles/appStyles';
import type { Materia, RespostaQuiz } from '../types';
import type { Question } from '../services/questions';

type Props = {
  pergunta: Question | null;
  perguntas: Question[];
  indice: number;
  materia: Materia;
  ano: number;
  pontos: number;
  selecionada: number | null;
  fim: boolean;
  progresso: number;
  respostas: RespostaQuiz[];
  responder: (indice: number) => void;
  sair: () => void;
  voltarMenu: () => void;
};

export default function QuizScreen(props: Props) {
  const {
    pergunta,
    perguntas,
    indice,
    materia,
    ano,
    pontos,
    selecionada,
    fim,
    progresso,
    respostas,
    responder,
    sair,
    voltarMenu,
  } = props;

  if (!fim && pergunta) {
    const feedback =
      selecionada !== null
        ? {
            acertou: selecionada === pergunta.resposta_correta,
            texto: pergunta.explicacao,
          }
        : null;

    return (
      <Card>
        <Text style={styles.badge}>
          Pergunta {indice + 1} de {perguntas.length} • {materia} ({ano}º ano)
        </Text>
        <View style={styles.progressWrap}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${Math.min(100, progresso)}%` }]} />
          </View>
          <Text style={styles.progressLabel}>{Math.round(progresso)}%</Text>
        </View>
        <Text style={styles.questionEmoji}>{pergunta.emoji}</Text>
        <Text style={styles.questionText}>{pergunta.pergunta}</Text>
        <Text style={styles.scoreText}>Pontuação atual: {pontos}</Text>
        <View style={styles.optionsList}>
          {pergunta.opcoes.map((texto, index) => {
            const correta = pergunta.resposta_correta;
            const estaSelecionada = selecionada === index;
            const mostrarCorreta = selecionada !== null && index === correta;
            const mostrarIncorreta =
              selecionada !== null && estaSelecionada && index !== correta;
            const ocultarOpcao =
              selecionada !== null && !mostrarCorreta && !mostrarIncorreta && index !== correta;
            let badge = '•';

            if (mostrarCorreta) badge = '✔️';
            if (mostrarIncorreta) badge = '❌';

            return (
              <Pressable
                key={`${pergunta.id}-${index}`}
                style={[
                  styles.option,
                  mostrarCorreta && styles.optionCorrect,
                  mostrarIncorreta && styles.optionWrong,
                  ocultarOpcao && styles.optionDimmed,
                  estaSelecionada && !mostrarCorreta && !mostrarIncorreta && styles.optionSelected,
                ]}
                onPress={() => responder(index)}
                disabled={selecionada !== null || fim}
              >
                <Text style={styles.optionBadge}>{badge}</Text>
                <Text style={styles.optionText}>{texto}</Text>
              </Pressable>
            );
          })}
        </View>
        {feedback && (
          <View
            style={[
              styles.feedbackBox,
              feedback.acertou ? styles.feedbackBoxSuccess : styles.feedbackBoxError,
            ]}
          >
            <Text style={styles.feedbackTitle}>
              {feedback.acertou ? '✅ Você acertou!' : '❌ Você errou!'}
            </Text>
            <Text style={styles.feedbackText}>{feedback.texto}</Text>
          </View>
        )}
        <View style={{ marginTop: 16 }}>
          <Button variant="secondary" onPress={sair}>
            Sair da Partida
          </Button>
        </View>
      </Card>
    );
  }

  return (
    <Card>
      <Text style={styles.resultTitle}>🎉 Fim do Quiz!</Text>
      <Text style={styles.resultText}>
        Você concluiu a rodada de {materia} ({ano}º ano) e acertou {pontos} de {perguntas.length}{' '}
        perguntas!
      </Text>
      <View style={styles.reviewSummary}>
        {perguntas.map((questao, index) => {
          const resposta = respostas.find((item) => item.id === questao.id);
          const acertou = resposta?.acertou ?? false;

          return (
            <View key={questao.id} style={styles.reviewItem}>
              <Text style={styles.reviewQuestion}>
                {index + 1}. {questao.pergunta}
              </Text>
              <Text
                style={[
                  styles.reviewStatus,
                  acertou ? styles.reviewStatusCorrect : styles.reviewStatusWrong,
                ]}
              >
                {acertou ? '✅ Acertou' : '❌ Errou'}
              </Text>
              <Text style={styles.reviewAnswer}>
                Sua resposta: {resposta ? questao.opcoes[resposta.selecionada] : '—'}
              </Text>
              <Text style={styles.reviewAnswer}>
                Resposta certa: {questao.opcoes[questao.resposta_correta]}
              </Text>
              <Text style={styles.reviewExplanation}>{questao.explicacao}</Text>
            </View>
          );
        })}
      </View>
      <Button variant="secondary" onPress={voltarMenu}>
        Menu Principal
      </Button>
    </Card>
  );
}
