/**
 * Conteúdo da "Trilha da divulgação".
 * Cada passo é renderizado pela tela StepPage — para criar um passo novo,
 * basta adicionar um objeto aqui, sem mexer em nenhum componente.
 *
 * examples: um texto por perfil (ver data/profiles.ts).
 * Trechos entre *asteriscos* aparecem em negrito, como no WhatsApp.
 */
import type { Step } from '../types'

export const steps: Step[] = [
  {
    id: 'identidade',
    emoji: '🪪',
    title: 'Sua cara na internet',
    summary: 'Escolha um nome fácil, uma boa foto e uma frase que diga quem você é.',
    duration: '15 min',
    why:
      'Quando alguém ouve falar de você, a primeira coisa que faz é procurar seu nome no celular. Se encontrar um nome claro, uma foto bonita e uma frase explicando o que você faz, já confia mais e fica com vontade de conhecer seu trabalho.',
    howTo: [
      {
        emoji: '🔤',
        title: 'Escolha um nome fácil',
        text:
          'Use o mesmo nome em todo lugar. Faça o teste: fale o nome em voz alta para alguém e peça para a pessoa escrever. Se ela acertar de primeira, está ótimo!',
      },
      {
        emoji: '📸',
        title: 'Tire uma foto de perfil simples',
        text:
          'Fique de frente para uma janela durante o dia. Fundo liso e rosto bem visível. Se preferir, use a foto do seu produto ou da sua marca — mas use a mesma imagem em todas as redes.',
      },
      {
        emoji: '✍️',
        title: 'Escreva sua frase de apresentação (a "bio")',
        text:
          'Responda três perguntas: O que você faz? Onde? Como a pessoa fala com você? Pronto: essa é a sua bio.',
      },
    ],
    exampleTitle: 'Exemplo de bio',
    examples: {
      music: '🎸 Samba autoral de Recife\n🎤 Shows em bares e eventos\n📲 Contrate pelo WhatsApp 👇',
      crafts: '🧶 Bolsas de crochê feitas à mão\n📍 BH – envio para todo o Brasil\n🛍️ Encomendas pelo WhatsApp 👇',
      theater: '🎭 Grupo de teatro de rua de Belém\n🎪 Espetáculos para escolas e praças\n📅 Agenda e contato no link 👇',
      visual: '🎨 Ilustradora em Curitiba\n🖼️ Quadros, retratos e encomendas\n💌 Peça o seu pelo link 👇',
    },
    tip: 'Coloque o mesmo nome e a mesma foto no Instagram, no WhatsApp e no Facebook. Assim as pessoas reconhecem você em qualquer lugar.',
    avoid: [
      'Nomes cheios de números, pontos e tracinhos (ex.: banda_sol.oficial_2024)',
      'Foto escura, tremida ou com muita gente',
      'Deixar a bio vazia ou só com emojis',
    ],
    tool: { route: '/ferramentas/bio', text: 'Criar minha bio com ajuda' },
  },
  {
    id: 'instagram',
    emoji: '📱',
    title: 'Uma vitrine no Instagram',
    summary: 'Crie ou arrume seu perfil e transforme em perfil profissional — é de graça.',
    duration: '20 min',
    why:
      'O Instagram funciona como uma vitrine aberta 24 horas: quem passa vê seu trabalho, salva, mostra para os amigos e chama você para conversar. O perfil profissional ainda mostra quantas pessoas viram cada postagem.',
    howTo: [
      {
        emoji: '⬇️',
        title: 'Baixe o aplicativo',
        text:
          'Abra a loja de aplicativos do celular (Play Store no Android, App Store no iPhone), procure "Instagram" e toque em Instalar. Crie a conta com seu e-mail ou número de telefone.',
      },
      {
        emoji: '💼',
        title: 'Mude para conta profissional',
        text:
          'No seu perfil, toque nas três listrinhas (☰) no canto de cima e entre nas configurações. Procure "Tipo de conta e ferramentas" e escolha "Mudar para conta profissional". Na categoria, escolha algo como "Artista", "Músico/banda" ou "Artesanato".',
      },
      {
        emoji: '🔗',
        title: 'Coloque um jeito de falar com você',
        text:
          'Toque em "Editar perfil" e adicione seu WhatsApp ou e-mail. Assim aparece um botão para as pessoas chamarem você com um toque.',
      },
      {
        emoji: '🖼️',
        title: 'Faça as 3 primeiras postagens',
        text:
          'Antes de divulgar o perfil, publique pelo menos 3 coisas: uma foto sua (ou do grupo), uma do trabalho pronto e uma de você trabalhando. Perfil vazio parece abandonado.',
      },
    ],
    exampleTitle: 'Ideia para as 3 primeiras postagens',
    examples: {
      music: '1️⃣ Foto da banda reunida, sorrindo\n2️⃣ Vídeo curto tocando o refrão de uma música\n3️⃣ Foto do último show: "Onde vai ser o próximo? 👀"',
      crafts: '1️⃣ Foto sua segurando suas peças\n2️⃣ Foto bem iluminada da peça mais bonita\n3️⃣ Vídeo das suas mãos trabalhando',
      theater: '1️⃣ Foto do elenco reunido\n2️⃣ Foto de uma cena marcante\n3️⃣ Vídeo de 15 segundos do ensaio',
      visual: '1️⃣ Foto sua no seu espaço de criação\n2️⃣ Foto de uma obra pronta\n3️⃣ Vídeo acelerado de um desenho sendo feito',
    },
    tip: 'Os nomes dos menus mudam um pouco quando o aplicativo atualiza. Se não achar uma opção, toque na lupa dentro das configurações e digite uma palavra, como "profissional".',
    avoid: [
      'Deixar o perfil fechado (privado): quem não segue você não consegue ver seu trabalho',
      'Comprar seguidores: eles são falsos — não compram, não comentam e não vão a shows',
    ],
  },
  {
    id: 'whatsapp',
    emoji: '💬',
    title: 'WhatsApp Business: seu balcão de atendimento',
    summary: 'Separe o pessoal do trabalho, mostre seus produtos e responda mais rápido.',
    duration: '20 min',
    why:
      'Boa parte das vendas e contratações acontece numa conversa de WhatsApp. O WhatsApp Business é gratuito e deixa você com cara de profissional: tem catálogo, respostas prontas e mensagem automática.',
    howTo: [
      {
        emoji: '⬇️',
        title: 'Instale o WhatsApp Business',
        text:
          'É um aplicativo diferente do WhatsApp comum (o ícone tem um "B"). Você pode usar um número só para o trabalho ou passar o seu número atual — o próprio aplicativo oferece trazer suas conversas.',
      },
      {
        emoji: '🏷️',
        title: 'Preencha o perfil comercial',
        text:
          'Coloque nome, foto, uma descrição curta, o horário de atendimento e o link do seu Instagram. Fica em Configurações › Ferramentas comerciais › Perfil comercial.',
      },
      {
        emoji: '🛍️',
        title: 'Monte seu catálogo',
        text:
          'Em "Catálogo", cadastre fotos dos seus produtos ou serviços com nome e preço. Bandas e grupos também podem: "Show acústico – 2 horas", por exemplo.',
      },
      {
        emoji: '⚡',
        title: 'Crie mensagens prontas',
        text:
          'Ligue a "Mensagem de saudação" (chega sozinha quando alguém fala com você pela primeira vez) e salve "Respostas rápidas" para o que você repete muito: preço, pagamento, endereço.',
      },
    ],
    exampleTitle: 'Exemplo de mensagem de saudação',
    examples: {
      music: 'Olá! 🎶 Obrigado por chamar a *Banda Sol de Quintal*! Para orçamento de show, me conte: data, cidade e tipo de evento. Respondo rapidinho!',
      crafts: 'Oi! 🧶 Que bom ter você por aqui! Veja nosso catálogo aqui no perfil. Para encomendas, me diga a peça e a cor que você quer 💛',
      theater: 'Olá! 🎭 Aqui é a *Cia. Pé no Palco*. Quer levar um espetáculo para sua escola ou evento? Me conte a data e o público, que respondemos em breve!',
      visual: 'Oi! 🎨 Obrigada pelo contato! Para encomendar um quadro ou retrato, me mande uma foto de referência e o tamanho que você quer.',
    },
    tip: 'Use a "Lista de transmissão" para mandar novidades para várias pessoas de uma vez. Ela só chega para quem salvou seu número — ou seja, para quem quer receber. Ninguém se sente incomodado.',
    avoid: [
      'Mandar mensagem em massa para quem não pediu',
      'Demorar dias para responder — se não puder na hora, deixe a "Mensagem de ausência" ligada',
    ],
  },
  {
    id: 'fotos',
    emoji: '📸',
    title: 'Fotos e vídeos bonitos só com o celular',
    summary: 'Truques simples de luz, fundo e enquadramento que fazem toda a diferença.',
    duration: '15 min + prática',
    why:
      'Na internet, as pessoas decidem em poucos segundos se vão parar para olhar. Uma foto clara e caprichada valoriza seu trabalho do mesmo jeito que uma vitrine arrumada valoriza uma loja.',
    howTo: [
      {
        emoji: '🪟',
        title: 'Use a luz da janela',
        text: 'Fotografe de dia, perto de uma janela, com a luz batendo de frente no que você quer mostrar. Evite o flash: ele deixa tudo duro e brilhoso.',
      },
      {
        emoji: '🧺',
        title: 'Arrume o fundo',
        text: 'Um lençol liso, uma parede clara ou uma mesa de madeira já resolvem. Tire do fundo tudo o que não ajuda a mostrar seu trabalho.',
      },
      {
        emoji: '🧽',
        title: 'Limpe a lente',
        text: 'Passe uma camiseta macia na câmera do celular. Parece bobagem, mas marca de dedo na lente deixa qualquer foto embaçada.',
      },
      {
        emoji: '📱',
        title: 'Grave vídeos com o celular em pé',
        text: 'Para Reels, Stories e Status, segure o celular na vertical. Vídeos curtos, de 15 a 30 segundos, mostrando o processo, costumam chamar muita atenção.',
      },
      {
        emoji: '🎧',
        title: 'Cuide do som',
        text: 'Grave em lugar silencioso, com o celular perto de quem fala ou toca. Barulho de rua ou ventilador atrapalha mais do que imagem simples.',
      },
    ],
    exampleTitle: 'Roteiro de vídeo curto (15 segundos)',
    examples: {
      music: '🎬 Comece com o instrumento bem de perto → mostre a banda tocando o refrão → termine escrevendo na tela: "Ouça completa no link da bio".',
      crafts: '🎬 Mostre o material cru (barro, linha, tecido) → suas mãos trabalhando, em vídeo acelerado → a peça pronta girando na sua mão.',
      theater: '🎬 Elenco se maquiando no camarim → 5 segundos de uma cena forte → texto na tela: "Sábado, 19h, na praça. Vem!"',
      visual: '🎬 Folha em branco → o desenho sendo feito, em vídeo acelerado → você segurando a obra pronta e sorrindo.',
    },
    tip: 'Tire várias fotos da mesma coisa, mudando um pouquinho o ângulo. Depois escolha a melhor e apague o resto. Fotógrafos profissionais fazem exatamente isso!',
    avoid: [
      'Dar zoom com os dedos: a foto perde qualidade. É melhor chegar mais perto',
      'Filtros muito fortes, que mudam a cor real do seu trabalho',
    ],
  },
  {
    id: 'rotina',
    emoji: '🗓️',
    title: 'O que postar (sem ficar sem ideia)',
    summary: 'Uma rotina leve de postagens que cabe na sua semana.',
    duration: '10 min',
    why:
      'Não precisa postar todo dia. O que funciona é ter constância: postar sempre nos mesmos dias, para as pessoas lembrarem de você. Duas ou três vezes por semana já é um ótimo começo.',
    howTo: [
      {
        emoji: '🧩',
        title: 'Misture 3 tipos de postagem',
        text: 'Mostre o trabalho pronto (o que você oferece), os bastidores (como você faz) e você mesmo (sua história). As pessoas se apegam a pessoas!',
      },
      {
        emoji: '📅',
        title: 'Escolha dias fixos',
        text: 'Por exemplo: terça e sábado. Coloque um alarme no celular para lembrar.',
      },
      {
        emoji: '💬',
        title: 'Puxe conversa na legenda',
        text: 'Termine o texto com uma pergunta: "Qual cor vocês preferem?" ou "Que música querem no próximo show?". E responda todo comentário.',
      },
      {
        emoji: '🤝',
        title: 'Marque e seja marcado',
        text: 'Marque o lugar do evento, os parceiros e quem aparece na foto. Isso leva seu trabalho para os seguidores dessas pessoas também.',
      },
    ],
    exampleTitle: 'Exemplo de legenda que puxa conversa',
    examples: {
      music: 'O ensaio de hoje rendeu música nova! 🎶 Ainda não tem nome… Me ajudem: que nome vocês dariam pra ela? 👇',
      crafts: 'Saiu do forno agora! 🏺 Fiz em duas cores e não consigo escolher: azul ou terracota? Comenta aqui 👇',
      theater: 'Primeiro ensaio com figurino! 🎭 Se vocês pudessem escolher nosso próximo espetáculo: comédia ou drama? 👇',
      visual: 'Esse retrato levou 12 horas pra ficar pronto ✨ Querem que eu mostre o passo a passo nos Stories? 👇',
    },
    tip: 'Sem ideia? A ferramenta "Plano da semana" monta um calendário com o que postar em cada dia, já com sugestão de legenda.',
    avoid: [
      'Postar só "compre", "promoção", "vendo" — isso cansa as pessoas',
      'Sumir por semanas e depois postar 10 coisas no mesmo dia',
    ],
    tool: { route: '/ferramentas/plano', text: 'Montar meu plano da semana' },
  },
  {
    id: 'evento',
    emoji: '📣',
    title: 'Divulgue seu evento e busque apoios',
    summary: 'Como convidar pessoas para seu show, feira ou apresentação — e onde buscar incentivo.',
    duration: '20 min',
    why:
      'Um bom convite tem as informações certas, chega na hora certa e é fácil de passar adiante. E conhecer os editais e apoios culturais da sua cidade pode transformar sua arte em renda.',
    howTo: [
      {
        emoji: '⏰',
        title: 'Comece a divulgar com antecedência',
        text: 'Uns 10 dias antes: primeiro aviso. 3 dias antes: lembrete. No dia: "É hoje!". Depois: agradeça e poste as fotos.',
      },
      {
        emoji: '📝',
        title: 'Coloque as 5 informações que não podem faltar',
        text: 'O quê, quando (dia e hora), onde (com endereço), quanto custa e como reservar ou comprar. Se faltar uma delas, muita gente desiste.',
      },
      {
        emoji: '📲',
        title: 'Espalhe em vários lugares',
        text: 'Poste no Instagram (no feed e nos Stories), coloque no Status do WhatsApp e mande nos grupos da sua cidade — com educação e só onde é permitido.',
      },
      {
        emoji: '🏛️',
        title: 'Procure apoios culturais',
        text:
          'Procure a Secretaria de Cultura da sua cidade ou do seu estado e acompanhe os editais públicos de cultura, como os da Política Nacional Aldir Blanc (PNAB). Muitos aceitam artistas independentes. Várias cidades também têm um "Mapa Cultural" na internet onde você pode cadastrar seu trabalho.',
      },
    ],
    exampleTitle: 'Exemplo de convite completo',
    examples: {
      music: '🎉 *Show da Banda Sol de Quintal*\n📅 Sábado, 12 de dezembro, às 20h\n📍 Bar do Zé – Rua das Flores, 120\n🎟️ R$ 15 na porta\n📲 Reservas: (81) 90000-0000',
      crafts: '🎉 *Feira Criativa do Bairro*\n📅 Domingo, 13 de dezembro, das 9h às 14h\n📍 Praça da Liberdade – em frente à igreja\n🎟️ Entrada gratuita\n🛍️ Aceitamos Pix e cartão',
      theater: '🎉 *Espetáculo "Histórias do Rio"*\n📅 Sábado, 12 de dezembro, às 17h\n📍 Praça da República – coreto\n🎟️ Gratuito, para toda a família\n🪑 Leve sua cadeira de praia!',
      visual: '🎉 *Exposição "Cores da Cidade"*\n📅 De 10 a 20 de dezembro, das 10h às 18h\n📍 Casa de Cultura – Rua XV, 500\n🎟️ Entrada gratuita\n🗣️ Bate-papo com a artista dia 12, às 19h',
    },
    tip: 'Na ferramenta "Convite de evento" você preenche os dados uma vez e recebe a mensagem pronta para o WhatsApp e a legenda para o Instagram.',
    avoid: [
      'Esquecer o endereço completo ou o horário',
      'Divulgar só no dia: a essa altura, as pessoas já têm compromisso',
    ],
    tool: { route: '/ferramentas/convite', text: 'Criar meu convite agora' },
  },
]

export const findStep = (id?: string): Step | undefined => steps.find((step) => step.id === id)
