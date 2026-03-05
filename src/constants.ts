import { Question, Profile } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Como você inicia seus vídeos nos primeiros 3 segundos?",
    options: [
      { text: "Começo me apresentando ou dando bom dia.", points: 0 },
      { text: "Vou direto ao assunto do vídeo.", points: 5 },
      { text: "Uso uma pergunta curiosa ou uma afirmação polêmica.", points: 8 },
      { text: "Uso um gancho visual impactante aliado a uma quebra de padrão sonora.", points: 10 }
    ]
  },
  {
    id: 2,
    text: "Qual a estrutura base dos seus roteiros?",
    options: [
      { text: "Não uso roteiro, gravo o que vem na cabeça.", points: 0 },
      { text: "Introdução, meio e conclusão simples.", points: 5 },
      { text: "Gancho, entrega de valor e CTA.", points: 8 },
      { text: "Gancho, Tensão Crescente, Recompensa e Loop de Retenção.", points: 10 }
    ]
  },
  {
    id: 3,
    text: "Como você monitora a retenção do seu público?",
    options: [
      { text: "Apenas olho o número de visualizações.", points: 0 },
      { text: "Vejo se as pessoas comentaram.", points: 5 },
      { text: "Analiso o gráfico de retenção para ver onde as pessoas saem.", points: 8 },
      { text: "Identifico os 'vales' de saída e ajusto o ritmo da edição para manter o pico.", points: 10 }
    ]
  },
  {
    id: 4,
    text: "Você utiliza gatilhos psicológicos no seu conteúdo?",
    options: [
      { text: "Não sei o que são gatilhos psicológicos.", points: 0 },
      { text: "Uso às vezes, como o de autoridade.", points: 5 },
      { text: "Uso escassez e urgência para vender.", points: 8 },
      { text: "Aplico Curiosidade, Prova Social e Antecipação em cada bloco do vídeo.", points: 10 }
    ]
  },
  {
    id: 5,
    text: "Como você escolhe os títulos (headlines) dos seus posts?",
    options: [
      { text: "Coloco o que descreve o vídeo.", points: 0 },
      { text: "Tento fazer algo chamativo.", points: 5 },
      { text: "Uso palavras fortes como 'Segredo' ou 'Erro'.", points: 8 },
      { text: "Crio tensão entre um desejo e um medo, testando pelo menos 3 variações.", points: 10 }
    ]
  },
  {
    id: 6,
    text: "Qual sua estratégia para incentivar o compartilhamento?",
    options: [
      { text: "Peço para as pessoas compartilharem no final.", points: 0 },
      { text: "Crio conteúdo que eu acho legal.", points: 5 },
      { text: "Faço listas ou tutoriais úteis.", points: 8 },
      { text: "Crio conteúdo que serve como 'moeda social' ou gera identificação imediata.", points: 10 }
    ]
  },
  {
    id: 7,
    text: "Como você entende o funcionamento do algoritmo?",
    options: [
      { text: "Acho que é sorte ou horário de postagem.", points: 0 },
      { text: "Sei que depende de curtidas e comentários.", points: 5 },
      { text: "Entendo que o algoritmo busca tempo de tela e satisfação.", points: 8 },
      { text: "Domino as métricas de distribuição: CTR, Retenção e Taxa de Re-watch.", points: 10 }
    ]
  },
  {
    id: 8,
    text: "Com que frequência você analisa sua consistência estratégica?",
    options: [
      { text: "Posto quando tenho tempo.", points: 0 },
      { text: "Tento postar todos os dias.", points: 5 },
      { text: "Analiso meus melhores posts uma vez por mês.", points: 8 },
      { text: "Realizo auditoria semanal de performance e replico padrões de sucesso.", points: 10 }
    ]
  }
];

export const PROFILES: Profile[] = [
  {
    id: 'invisivel',
    name: 'Invisível Estratégico',
    diagnosis: 'Você está postando no vazio. Seu conteúdo não tem os elementos básicos para prender a atenção de um estranho.',
    strengths: ['Vontade de começar', 'Autenticidade inicial'],
    weaknesses: ['Falta de ganchos', 'Roteiros sem estrutura', 'Desconhecimento de métricas'],
    message: 'Existe um sistema invisível que separa quem é visto de quem é ignorado. Você ainda não o acessou.',
    minScore: 0,
    maxScore: 25
  },
  {
    id: 'intuitivo',
    name: 'Criador Intuitivo',
    diagnosis: 'Você tem lampejos de sucesso, mas não sabe por que eles acontecem. Sua viralização é obra do acaso.',
    strengths: ['Boa comunicação', 'Cria conteúdo com facilidade'],
    weaknesses: ['Falta de previsibilidade', 'Dependência da "sorte"', 'Baixa retenção média'],
    message: 'A intuição te trouxe até aqui, mas a estratégia é o que vai te levar ao próximo nível.',
    minScore: 26,
    maxScore: 50
  },
  {
    id: 'estrategista',
    name: 'Estrategista em Formação',
    diagnosis: 'Você já entende o jogo, mas ainda falha na execução técnica ou na consistência dos gatilhos.',
    strengths: ['Conhece as métricas', 'Usa ganchos intencionais', 'Roteiros estruturados'],
    weaknesses: ['Edição não otimizada para retenção', 'Falta de tensão nas headlines'],
    message: 'Você está a poucos ajustes de dominar o algoritmo. O sistema já começou a trabalhar para você.',
    minScore: 51,
    maxScore: 70
  },
  {
    id: 'explosao',
    name: 'Potencial de Explosão',
    diagnosis: 'Você domina as engrenagens da viralização. Cada post seu é uma arma estratégica desenhada para explodir.',
    strengths: ['Domínio de ganchos e retenção', 'Headline de alta tensão', 'Análise de dados precisa'],
    weaknesses: ['Risco de estagnação por excesso de fórmula', 'Necessidade de escala'],
    message: 'Você já entende o sistema. Agora, você só precisa da ferramenta certa para escalar essa explosão infinitamente.',
    minScore: 71,
    maxScore: 80
  }
];
