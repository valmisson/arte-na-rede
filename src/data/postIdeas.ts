/**
 * Banco de ideias usado pela ferramenta "Plano da semana".
 * howTo e caption recebem o perfil escolhido (data/profiles.ts)
 * para adaptar o texto ao tipo de arte da pessoa.
 * O que está entre [colchetes] a pessoa troca pelas próprias informações.
 */
import type { Frequency, PostIdea } from '../types'

export const postIdeas: PostIdea[] = [
  {
    id: 'bastidores',
    emoji: '🎬',
    title: 'Bastidores',
    goal: 'Mostrar como seu trabalho nasce',
    howTo: () => 'Grave 15 segundos de você trabalhando. Não precisa falar nada — o processo já é interessante.',
    caption: (p) =>
      `Bastidores de hoje no ${p.vocab.workspace} 👀 Quem aí gosta de ver como ${p.vocab.work} nasce? Comenta um 🔥 se quiser ver mais!`,
  },
  {
    id: 'apresentacao',
    emoji: '🙋',
    title: 'Quem está por trás',
    goal: 'Criar conexão: as pessoas apoiam quem elas conhecem',
    howTo: () => 'Uma foto sua (ou do grupo) sorrindo, no lugar onde você cria.',
    caption: (p) =>
      `Prazer, eu sou [seu nome]! 👋 Faço ${p.vocab.whatYouDo} há [tempo] aqui em [sua cidade]. Conta pra mim: de onde você está me vendo? 📍`,
  },
  {
    id: 'vitrine',
    emoji: '🌟',
    title: 'Trabalho pronto',
    goal: 'Mostrar o que você oferece',
    howTo: (p) => `Mostre ${p.vocab.showcase}. Use luz da janela e fundo limpo.`,
    caption: () =>
      'Feito com muito carinho ✨ [Conte em uma frase o que é e para quem é]. Quer saber mais ou encomendar? Me chama no direct! 💌',
  },
  {
    id: 'antes-depois',
    emoji: '🔁',
    title: 'Antes e depois',
    goal: 'Mostrar o valor e o tempo do seu trabalho',
    howTo: () => 'Duas fotos lado a lado (ou um vídeo curto): como começou e como terminou.',
    caption: (p) =>
      `Do começo ao fim 🔁 Esse foi o caminho de ${p.vocab.work}. Quanto tempo vocês acham que levou? Chuta aí nos comentários! ⏳`,
  },
  {
    id: 'pergunta',
    emoji: '❓',
    title: 'Pergunte ao público',
    goal: 'Puxar conversa e descobrir o que as pessoas gostam',
    howTo: () => 'Use a figurinha de enquete nos Stories, ou faça a pergunta no fim da legenda.',
    caption: (p) =>
      `Preciso da ajuda de vocês! 🤔 O que vocês preferem para ${p.vocab.next}: [opção A] ou [opção B]? Responde aqui 👇`,
  },
  {
    id: 'depoimento',
    emoji: '💬',
    title: 'Depoimento',
    goal: 'Mostrar que outras pessoas confiam em você',
    howTo: () => 'Tire um print (foto da tela) de uma mensagem carinhosa de cliente ou fã. Peça autorização antes e esconda o número da pessoa.',
    caption: () =>
      'Mensagens assim fazem o meu dia 🥹💛 Obrigado(a), [nome da pessoa]! Se você também já conhece meu trabalho, deixa um 💛 aqui.',
  },
  {
    id: 'agenda',
    emoji: '📅',
    title: 'Agenda e novidades',
    goal: 'Avisar onde e quando encontrar você',
    howTo: () => 'Divulgue seu próximo compromisso. A ferramenta "Convite de evento" escreve o texto completo para você.',
    caption: (p) =>
      `Anota aí! 📅 ${capitalize(p.vocab.nextEvent)} vai ser [dia], às [hora], em [lugar]. Marca aqui quem vai com você! 👇`,
  },
  {
    id: 'historia',
    emoji: '📖',
    title: 'Sua história',
    goal: 'Contar por que você faz o que faz',
    howTo: () => 'Uma foto antiga ou um vídeo de menos de 1 minuto, você falando olhando para a câmera.',
    caption: (p) =>
      `Vocês sabiam que eu comecei [conte como começou]? 📖 Até hoje faço ${p.vocab.whatYouDo} pelo mesmo motivo: [seu motivo]. E você, tem alguma paixão desde criança?`,
  },
]

/** Dias sugeridos conforme quantas vezes por semana a pessoa consegue postar. */
export const daysByFrequency: Record<Frequency, string[]> = {
  2: ['Terça', 'Sábado'],
  3: ['Segunda', 'Quarta', 'Sexta'],
  4: ['Segunda', 'Quarta', 'Sexta', 'Domingo'],
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}
