/**
 * Tipos de arte atendidos pelo guia.
 * Cada perfil traz um "vocabulário" usado para personalizar
 * exemplos, legendas e textos das ferramentas.
 */
import type { Profile } from '../types'

export const profiles: Profile[] = [
  {
    id: 'music',
    emoji: '🎸',
    name: 'Música / Banda',
    shortName: 'Música',
    description: 'Cantores, bandas, DJs, grupos de samba, forró, rap…',
    category: 'Músico/banda',
    hashtags: ['musicaindependente', 'musicaautoral', 'aovivo'],
    vocab: {
      work: 'uma música',
      whatYouDo: 'música autoral',
      workspace: 'ensaio',
      showcase: 'um vídeo curto tocando o refrão de uma música',
      next: 'o próximo show',
      nextEvent: 'o próximo show',
    },
    bioExample: {
      name: 'Banda Sol de Quintal',
      whatYouDo: 'Samba autoral',
      city: 'Recife – PE',
      highlight: 'Roda de samba com músicas próprias',
      callToAction: 'Contrate para seu evento 👇',
    },
    eventExample: {
      name: 'Show da Banda Sol de Quintal',
      description: 'Uma noite de samba autoral com participação especial da Velha Guarda do bairro.',
      place: 'Bar do Zé – Rua das Flores, 120',
      price: 'R$ 15 na porta',
      contact: '(81) 90000-0000',
      city: 'Recife',
    },
  },
  {
    id: 'crafts',
    emoji: '🧶',
    name: 'Artesanato',
    shortName: 'Artesanato',
    description: 'Crochê, cerâmica, bordado, madeira, bijuteria, costura…',
    category: 'Artesanato',
    hashtags: ['artesanato', 'feitoamao', 'artesanatobrasileiro'],
    vocab: {
      work: 'uma peça',
      whatYouDo: 'artesanato feito à mão',
      workspace: 'ateliê',
      showcase: 'uma foto caprichada da sua peça mais bonita',
      next: 'a próxima coleção',
      nextEvent: 'a próxima feira',
    },
    bioExample: {
      name: 'Ateliê Mãos de Barro',
      whatYouDo: 'Cerâmica feita à mão',
      city: 'Belo Horizonte – MG',
      highlight: 'Peças únicas, envio para todo o Brasil',
      callToAction: 'Encomendas pelo WhatsApp 👇',
    },
    eventExample: {
      name: 'Feira Criativa do Bairro',
      description: 'Cerâmica, crochê, comidinhas e música ao vivo. Traga a família!',
      place: 'Praça da Liberdade – em frente à igreja',
      price: '',
      contact: '(31) 90000-0000',
      city: 'Belo Horizonte',
    },
  },
  {
    id: 'theater',
    emoji: '🎭',
    name: 'Teatro / Dança / Circo',
    shortName: 'Cênicas',
    description: 'Grupos de teatro, companhias de dança, palhaços, circo…',
    category: 'Grupo de artes cênicas',
    hashtags: ['teatro', 'artescenicas', 'culturalocal'],
    vocab: {
      work: 'um espetáculo',
      whatYouDo: 'teatro',
      workspace: 'ensaio',
      showcase: 'uma foto marcante de uma cena',
      next: 'a próxima temporada',
      nextEvent: 'a próxima apresentação',
    },
    bioExample: {
      name: 'Cia. Pé no Palco',
      whatYouDo: 'Teatro de rua',
      city: 'Belém – PA',
      highlight: 'Espetáculos para escolas, praças e eventos',
      callToAction: 'Agenda e contato no link 👇',
    },
    eventExample: {
      name: 'Espetáculo "Histórias do Rio"',
      description: 'Teatro de rua para toda a família, com bonecos gigantes e música ao vivo.',
      place: 'Praça da República – coreto',
      price: '',
      contact: '(91) 90000-0000',
      city: 'Belém',
    },
  },
  {
    id: 'visual',
    emoji: '🎨',
    name: 'Artes visuais / Foto',
    shortName: 'Visuais',
    description: 'Pintura, ilustração, grafite, fotografia, tatuagem…',
    category: 'Artista',
    hashtags: ['arte', 'artistabrasileiro', 'arteindependente'],
    vocab: {
      work: 'uma obra',
      whatYouDo: 'arte',
      workspace: 'ateliê',
      showcase: 'uma foto da obra pronta, bem iluminada',
      next: 'a próxima série de obras',
      nextEvent: 'a próxima exposição',
    },
    bioExample: {
      name: 'Ana Traços',
      whatYouDo: 'Ilustradora e pintora',
      city: 'Curitiba – PR',
      highlight: 'Retratos e quadros sob encomenda',
      callToAction: 'Peça o seu pelo link 👇',
    },
    eventExample: {
      name: 'Exposição "Cores da Cidade"',
      description: 'Pinturas e ilustrações inspiradas nos bairros de Curitiba. Bate-papo com a artista às 19h.',
      place: 'Casa de Cultura – Rua XV, 500',
      price: '',
      contact: '(41) 90000-0000',
      city: 'Curitiba',
    },
  },
]

/** Perfil usado enquanto a pessoa ainda não escolheu o seu. */
export const defaultProfile: Profile = profiles[0]
