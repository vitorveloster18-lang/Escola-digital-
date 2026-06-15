import { Chapter, SecurityScoreItem, QuizQuestion, SimulatedScenario } from './types';

export interface Module {
  id: number;
  title: string;
  isBonus?: boolean;
  description?: string;
  wordCount?: number;
  summary?: string[];
}

export interface Course {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  modules: Module[];
  status: 'available' | 'soon';
  price: number;
  learnPoints?: string[];
  targetAudience?: string[];
  specialNotice?: string;
}

export const ALL_COURSES: Course[] = [
  {
    id: 1,
    title: 'Segurança Digital',
    description: 'Aprenda a navegar com segurança, evitar golpes e proteger seus dados.',
    icon: '🔐',
    color: '#DC2626',
    status: 'available',
    price: 14.9,
    modules: [
      { id: 1, title: 'Golpes no WhatsApp', description: 'Proteja seu app de mensagens contra clonagem e sim swapping.', wordCount: 1500, summary: ['WhatsApp não envia SMS com códigos de confirmação', 'Ative a Confirmação em Duas Etapas com PIN', 'Golpistas usam foto do familiar em outro número', 'Oculte sua foto de perfil para não-contatos', 'Nunca transfira dinheiro por mensagens urgentes'] },
      { id: 2, title: 'Golpes do Pix e Bancos', description: 'Entenda como ocorrem as frentes de Pix agendados e faturas.', wordCount: 1800, summary: ['Chave Pix é apenas um "apelido" da conta', 'Sempre confira o NOME da pessoa antes de confirmar', 'Pix cai na hora; agendados podem ser cancelados', 'Ajuste os limites noturnos do app do banco', 'Bancos não ligam pedindo senha ou Pix teste'] },
      { id: 3, title: 'Links Perigosos e Sites Falsos', description: 'Aprenda a detectar o phishing em SMS, emails e páginas copiadas.', wordCount: 1350, summary: ['Desconfie de links em SMS de supostas atualizações', 'Sites falsos podem ter cadeado, não confie só nisso', 'Promoções boas demais geralmente são iscas', 'Busque o nome da loja no Google em vez de clicar no link', 'Correios não mandam taxa por SMS'] },
      { id: 4, title: 'Senhas, Celular e Privacidade', description: 'Crie barreiras físicas e lógicas no seu telefone e de seus familiares.', wordCount: 1950, summary: ['Use senha PIN longa ou biometria no celular', 'Não grave senhas no bloco de notas', 'Oculte apps de banco dentro de pastas seguras', 'Ative o bloqueio de tela rápido', 'Não use a mesma senha para tudo'] },
      { id: 5, title: 'Golpes com IA', isBonus: true, description: 'Saiba como criminosos fabricam deepfakes de voz e imagem em 2026.', wordCount: 1200, summary: ['Áudios de voz recriados pela IA parecem perfeitos', 'Vídeos de famosos recomendando apps podem ser fakes', 'Combine uma palavra-chave de segurança em família', 'Analise erros nos dedos ou bordas da imagem fake'] },
      { id: 6, title: 'Manual de Emergência', isBonus: true, description: 'Seu roteiro de salvamento rápido com o MED e delegacias digitais.', wordCount: 1050, summary: ['Avise seu banco em até 30 minutos (MED)', 'Faça um Boletim de Ocorrência Online ou Físico', 'Avise seus amigos pelas redes sociais', 'Bloqueie o celular pelo IMEI da operadora'] }
    ]
  },
  { 
    id: 2, 
    title: 'Apps de Bancos Digitais', 
    description: 'Aprenda a usar os aplicativos de banco com segurança e confiança. Do Pix ao pagamento de contas, tudo explicado passo a passo com imagens reais dos principais bancos do Brasil.', 
    icon: '🏦', 
    color: '#059669', 
    status: 'soon', 
    price: 14.9, 
    modules: [
      { id: 1, title: 'Primeiros Passos no Banco Digital', description: 'Entenda a tela inicial, menu e como navegar nos apps dos principais bancos', wordCount: 1500 },
      { id: 2, title: 'Pix Sem Medo', description: 'Tudo sobre Pix: enviar, receber, agendar, criar chaves e configurar limites de segurança', wordCount: 1800 },
      { id: 3, title: 'Pagamentos e Transferências', description: 'Como pagar contas, boletos, impostos e fazer transferências pelo app com confiança', wordCount: 1650 },
      { id: 4, title: 'Cartão de Crédito e Débito', description: 'Cartão virtual, fatura, limite, bloqueio e como usar em compras online com segurança', wordCount: 1950 },
      { id: 5, title: 'Configurações de Segurança', isBonus: true, description: 'Biometria, alertas, limites noturnos e tudo que protege seu dinheiro sem complicação', wordCount: 1500 },
      { id: 6, title: 'Problemas e Soluções', isBonus: true, description: 'O que fazer se transferiu errado, conta bloqueada, cartão clonado ou app com erro', wordCount: 1650 }
    ],
    learnPoints: [
      'Como fazer e receber Pix com segurança total',
      'Como pagar contas, boletos e impostos pelo app',
      'Como fazer transferências sem medo de errar',
      'Como consultar extrato e entender cada informação',
      'Como configurar limites de Pix e cartão',
      'Como ativar notificações de segurança',
      'Como usar cartão virtual para compras online',
      'O que fazer se seu app for invadido'
    ],
    targetAudience: [
      'Para quem tem banco digital mas usa só o básico com medo de errar',
      'Para quem ainda vai na agência porque não confia no app',
      'Para quem quer ajudar pais ou avós a usarem o banco pelo celular'
    ]
  },
  { 
    id: 3, 
    title: 'Apps de Mensagens', 
    description: 'Domine o WhatsApp, Telegram e Messenger do básico ao avançado. Aprenda todos os recursos, configure sua privacidade e use a comunicação digital com total confiança e segurança.', 
    icon: '💬', 
    color: '#25D366', 
    status: 'soon', 
    price: 14.9, 
    modules: [
      { id: 1, title: 'WhatsApp: Do Básico ao Intermediário', description: 'Enviar mensagens, fotos, vídeos, documentos, localização, contatos e mensagens de voz' },
      { id: 2, title: 'WhatsApp: Recursos Avançados', description: 'Grupos, comunidades, listas de transmissão, status, figurinhas e canais' },
      { id: 3, title: 'WhatsApp: Privacidade e Segurança', description: 'Todas as configurações que protegem sua conta e seus dados pessoais' },
      { id: 4, title: 'Telegram: O App Poderoso', description: 'Como usar o Telegram, seus canais, bots e recursos exclusivos' },
      { id: 5, title: 'Messenger e Outros Apps', isBonus: true, description: 'Facebook Messenger, Signal e como escolher o app certo para cada situação' },
      { id: 6, title: 'Erros Comuns e Soluções', isBonus: true, description: 'Os 20 problemas mais frequentes e como resolver cada um em 2 minutos' }
    ],
    learnPoints: [
      'Como usar TODOS os recursos do WhatsApp',
      'Como configurar privacidade e segurança',
      'Como criar e gerenciar grupos',
      'Como usar figurinhas, status e comunidades',
      'Como fazer chamadas de vídeo e áudio',
      'Como usar o WhatsApp Business',
      'Como usar o Telegram (o app que mais cresce)',
      'Como usar o Messenger do Facebook'
    ],
    targetAudience: [
      'Para quem só usa o WhatsApp para o básico e quer explorar todos os recursos',
      'Para quem tem medo de mexer nas configurações e acabar "estragando" alguma coisa',
      'Para quem ouve falar do Telegram mas nunca entendeu pra que serve'
    ]
  },
  { 
    id: 4, 
    title: 'Redes Sociais', 
    description: 'Aprenda a usar Facebook, Instagram e TikTok com segurança e confiança. Saiba postar, interagir, proteger sua privacidade e aproveitar as redes sociais sem riscos.', 
    icon: '📱', 
    color: '#1877F2', 
    status: 'soon', 
    price: 14.9, 
    modules: [
      { id: 1, title: 'Facebook do Zero', description: 'Criar conta, adicionar amigos, postar, curtir, comentar e participar de grupos' },
      { id: 2, title: 'Instagram para Iniciantes', description: 'Feed, stories, reels, direct e como criar conteúdo que seus amigos vão adorar' },
      { id: 3, title: 'TikTok e YouTube', description: 'Como consumir conteúdo e criar vídeos simples nas plataformas que mais crescem no Brasil' },
      { id: 4, title: 'Privacidade nas Redes', description: 'Configurações essenciais de segurança em cada rede social para proteger seus dados' },
      { id: 5, title: 'Como Identificar Fake News', isBonus: true, description: 'Técnicas simples para verificar se uma notícia ou post é verdadeiro antes de compartilhar' },
      { id: 6, title: 'Guia de Etiqueta Digital', isBonus: true, description: 'O que fazer e não fazer nas redes sociais, como lidar com haters e proteger sua reputação' }
    ],
    learnPoints: [
      'Como usar o Facebook de forma segura',
      'Como usar o Instagram (posts, stories, reels)',
      'Como entender e usar o TikTok',
      'Como configurar privacidade em cada rede',
      'Como reconhecer perfis falsos e golpes',
      'Como controlar o que aparece no seu feed',
      'Como postar fotos e vídeos sem expor dados',
      'Como usar o YouTube para aprender'
    ],
    targetAudience: [
      'Para quem quer participar das redes sociais mas tem medo de se expor',
      'Para quem já usa mas não entende metade dos recursos disponíveis',
      'Para quem quer se conectar com filhos e netos nas plataformas que eles usam'
    ]
  },
  { 
    id: 5, 
    title: 'E-mail', 
    description: 'Aprenda a criar, usar e organizar seu e-mail com segurança. Gmail, Outlook e Yahoo explicados passo a passo. Domine a ferramenta essencial para cadastros, trabalho e comunicação online.', 
    icon: '📧', 
    color: '#EA4335', 
    status: 'soon', 
    price: 14.9, 
    modules: [
      { id: 1, title: 'Criando seu Primeiro E-mail', description: 'Passo a passo completo para criar uma conta Gmail do zero, com dicas de segurança' },
      { id: 2, title: 'Usando o E-mail no Dia a Dia', description: 'Enviar, responder, anexar, organizar pastas e manter sua caixa de entrada limpa' },
      { id: 3, title: 'Outlook e Outros E-mails', description: 'Como criar e usar Outlook e Yahoo, e quando cada um é a melhor opção' },
      { id: 4, title: 'Segurança no E-mail', description: 'Como identificar golpes por e-mail, configurar verificação em duas etapas e proteger sua conta' },
      { id: 5, title: 'E-mail Profissional', isBonus: true, description: 'Como usar o e-mail para trabalho, criar assinatura profissional e causar boa impressão' },
      { id: 6, title: 'Problemas e Soluções', isBonus: true, description: 'Os 15 erros mais comuns no e-mail e como resolver cada um rapidamente' }
    ],
    learnPoints: [
      'Como criar seu primeiro e-mail (Gmail)',
      'Como enviar, responder e encaminhar mensagens',
      'Como anexar fotos, documentos e arquivos',
      'Como organizar a caixa de entrada',
      'Como identificar spam e e-mails falsos',
      'Como criar senha segura e recuperar acesso',
      'Como usar o Outlook e Yahoo',
      'Como usar o e-mail no celular e no computador'
    ],
    targetAudience: [
      'Para quem nunca criou um e-mail e precisa de um para cadastros e serviços',
      'Para quem tem e-mail mas não sabe usar direito',
      'Para quem recebe muitas mensagens e não sabe separar o importante do spam'
    ]
  },
  { 
    id: 6, 
    title: 'Configurações Android', 
    description: 'Aprenda TODAS as configurações do seu celular Android. Samsung, Motorola, Xiaomi — cada marca explicada separadamente. Otimize bateria, libere espaço e personalize tudo do seu jeito.', 
    icon: '🤖', 
    color: '#3DDC84', 
    status: 'soon', 
    price: 14.9, 
    modules: [
      { id: 1, title: 'Conhecendo seu Android', description: 'Tela inicial, gaveta de apps, barra de notificações e atalhos essenciais' },
      { id: 2, title: 'Personalize seu Celular', description: 'Fonte, brilho, papel de parede, sons, modo escuro e acessibilidade' },
      { id: 3, title: 'Armazenamento e Bateria', description: 'Como liberar espaço, limpar cache, desinstalar apps e fazer a bateria durar' },
      { id: 4, title: 'Conexões e Atualizações', description: 'Wi-Fi, Bluetooth, dados móveis, atualizações de apps e do sistema Android' },
      { id: 5, title: 'Segurança do Android', isBonus: true, description: 'Bloqueio de tela, biometria, Encontre Meu Dispositivo, proteção contra roubo' },
      { id: 6, title: 'Resolva Qualquer Problema', isBonus: true, description: 'Os 20 problemas mais comuns do Android e como resolver sem precisar de técnico' }
    ],
    learnPoints: [
      'Como personalizar a tela inicial do celular',
      'Como ajustar fonte, brilho e som',
      'Como liberar espaço e memória',
      'Como fazer a bateria durar mais',
      'Como configurar Wi-Fi e dados móveis',
      'Como gerenciar notificações sem enlouquecer',
      'Como atualizar apps e o sistema',
      'Como fazer backup e não perder nada'
    ],
    targetAudience: [
      'Para quem tem celular Android mas só sabe fazer o básico e tem medo de mexer',
      'Para quem reclama que o celular tá lento, cheio ou sem bateria',
      'Para quem sempre pede ajuda pros filhos pra resolver coisas simples no celular'
    ]
  },
  { 
    id: 7, 
    title: 'Configurações iPhone', 
    description: 'Domine seu iPhone do básico ao avançado. iOS 17 e iOS 18 explicados passo a passo. Aproveite todos os recursos, organize seu aparelho e use a tecnologia Apple ao máximo.', 
    icon: '🍎', 
    color: '#1D1D1F', 
    status: 'soon', 
    price: 14.9, 
    modules: [
      { id: 1, title: 'Primeiros Passos no iPhone', description: 'Tela inicial, Central de Controle, gestos, Face ID e Apple ID explicados do zero' },
      { id: 2, title: 'Personalize seu iPhone', description: 'Tela de Bloqueio, widgets, modo escuro, foco, papel de parede e acessibilidade' },
      { id: 3, title: 'iCloud e Armazenamento', description: 'Como funciona o iCloud, como liberar espaço, gerenciar fotos e fazer backup' },
      { id: 4, title: 'Recursos Avançados', description: 'AirDrop, Siri, atalhos, Apple Pay, mapas e integração com outros dispositivos Apple' },
      { id: 5, title: 'Segurança do iPhone', isBonus: true, description: 'Proteção contra roubo, Buscar iPhone, senhas salvas e privacidade total' },
      { id: 6, title: 'Migrou do Android?', isBonus: true, description: 'Guia completo para quem trocou de Android para iPhone e está perdido no novo sistema' }
    ],
    learnPoints: [
      'Como navegar pelo iOS com confiança',
      'Como configurar Face ID e Apple ID',
      'Como usar iCloud sem ficar sem espaço',
      'Como personalizar tela, sons e notificações',
      'Como transferir dados do Android para iPhone',
      'Como usar AirDrop, Siri e outros recursos',
      'Como fazer backup no iCloud',
      'Como proteger seu iPhone contra roubo'
    ],
    targetAudience: [
      'Para quem comprou um iPhone e ainda não sabe usar todos os recursos',
      'Para quem migrou do Android e está se sentindo perdido no iOS',
      'Para quem quer aproveitar tudo que pagou pelo aparelho'
    ]
  },
  { 
    id: 8, 
    title: 'Usar Computador', 
    description: 'Aprenda a usar o computador do zero absoluto. Windows 11 explicado como se fosse uma conversa. Mouse, teclado, pastas, internet, impressora — tudo passo a passo sem complicação.', 
    icon: '💻', 
    color: '#0078D4', 
    status: 'soon', 
    price: 14.9, 
    modules: [
      { id: 1, title: 'O Computador do Zero', description: 'Ligar, desligar, tela inicial, mouse, teclado e conceitos básicos explicados com analogias do mundo real' },
      { id: 2, title: 'Pastas, Arquivos e Documentos', description: 'Como organizar seus documentos, criar pastas, copiar, colar, renomear e encontrar tudo' },
      { id: 3, title: 'Internet e Navegador', description: 'Como usar o Chrome, pesquisar no Google, salvar favoritos e navegar com segurança' },
      { id: 4, title: 'Ferramentas do Dia a Dia', description: 'Word, Excel básico, impressora, pen drive, câmera e videochamadas pelo computador' },
      { id: 5, title: 'Segurança no Computador', isBonus: true, description: 'Antivírus, atualizações, senhas e como evitar vírus e golpes no computador' },
      { id: 6, title: 'Resolva Qualquer Problema', isBonus: true, description: 'Computador lento, sem internet, tela azul e os problemas mais comuns resolvidos' }
    ],
    learnPoints: [
      'Como ligar, desligar e usar o computador',
      'Como usar mouse e teclado com confiança',
      'Como entender a área de trabalho e pastas',
      'Como navegar na internet com segurança',
      'Como usar o Google para pesquisar',
      'Como criar e salvar documentos',
      'Como usar impressora e pen drive',
      'Como fazer videochamadas pelo computador'
    ],
    targetAudience: [
      'Para quem nunca usou computador e quer começar do zero absoluto',
      'Para quem precisa usar o computador no trabalho mas tem vergonha de perguntar',
      'Para quem tem computador em casa mas só os filhos sabem usar'
    ]
  },
  { 
    id: 9, 
    title: 'Inteligência Artificial', 
    description: 'Descubra o que é Inteligência Artificial e como usar no seu dia a dia. ChatGPT, Gemini, Claude e outras ferramentas explicadas de forma simples. Sem medo, sem mistério.', 
    icon: '🧠', 
    color: '#7C3AED', 
    status: 'soon', 
    price: 14.9, 
    modules: [
      { id: 1, title: 'O que é IA (Sem Mistério)', description: 'Explicação simples do que é, como funciona, o que faz e o que não faz' },
      { id: 2, title: 'ChatGPT na Prática', description: 'Como criar conta, fazer perguntas inteligentes, pedir ajuda com tarefas e usar no dia a dia' },
      { id: 3, title: 'Gemini, Claude e Outras IAs', description: 'As principais ferramentas de IA comparadas, quando usar cada uma e por quê' },
      { id: 4, title: 'IA no Dia a Dia', description: 'Casos práticos: receitas, cartas, traduções, planejamento, estudos e muito mais' },
      { id: 5, title: 'Criando Imagens com IA', isBonus: true, description: 'Como gerar imagens, editar fotos e criar conteúdo visual usando inteligência artificial' },
      { id: 6, title: 'IA com Segurança', isBonus: true, description: 'O que compartilhar e não compartilhar com IA, privacidade, limites éticos e como não ser enganado por conteúdo gerado por IA' }
    ],
    learnPoints: [
      'O que é IA e para que serve (de verdade)',
      'Como usar o ChatGPT para tarefas do dia a dia',
      'Como usar o Gemini do Google',
      'Como usar o Claude da Anthropic',
      'Como criar imagens com IA',
      'Como usar IA para escrever textos',
      'Como usar IA para aprender coisas novas',
      'O que a IA NÃO pode fazer (limites reais)'
    ],
    targetAudience: [
      'Para quem ouve falar de IA todo dia mas não sabe por onde começar',
      'Para quem tem curiosidade mas acha que IA é muito difícil ou "coisa de jovem"',
      'Para quem quer usar tecnologia moderna sem ficar para trás'
    ]
  },
  { 
    id: 10, 
    title: 'Ganhar Dinheiro na Internet', 
    description: 'Aprenda formas REAIS e comprovadas de gerar renda usando a internet. Canva, CapCut e outras ferramentas acessíveis explicadas passo a passo. Sem promessas falsas — só oportunidades reais que exigem esforço real.', 
    icon: '💰', 
    color: '#F59E0B', 
    status: 'soon', 
    price: 14.9, 
    modules: [
      { id: 1, title: 'A Verdade sobre Ganhar na Internet', description: 'Oportunidades reais, esforço necessário, quanto dá pra ganhar e por onde começar (sem ilusões e sem promessas vazias)' },
      { id: 2, title: 'Canva: Crie Artes Profissionais', description: 'Do zero ao avançado no Canva. Posts, logos, apresentações e materiais para vender seus serviços' },
      { id: 3, title: 'CapCut: Edite Vídeos como Pro', description: 'Como editar vídeos para redes sociais, legendas automáticas, efeitos e transições' },
      { id: 4, title: 'Seu Primeiro Negócio Digital', description: 'Modelos de negócios acessíveis: freelancer, afiliado, criador de conteúdo e venda de produtos digitais' },
      { id: 5, title: 'Ferramentas Avançadas', isBonus: true, description: 'ElevenLabs, Supabase e outras ferramentas para quem quer ir além do básico' },
      { id: 6, title: 'Cuidado com os Golpes', isBonus: true, description: 'Como identificar promessas falsas de "dinheiro fácil", pirâmides financeiras e esquemas que só querem seu dinheiro' }
    ],
    learnPoints: [
      'Formas reais de ganhar dinheiro online',
      'Como usar o Canva para criar artes profissionais',
      'Como usar o CapCut para editar vídeos',
      'Como vender produtos e serviços pelo celular',
      'Como criar conteúdo para redes sociais',
      'Como identificar golpes de "dinheiro fácil"',
      'Como montar seu primeiro negócio digital',
      'Ferramentas gratuitas para começar'
    ],
    targetAudience: [
      'Para quem quer uma renda extra usando apenas o celular e a internet',
      'Para quem está desempregado e quer explorar oportunidades digitais',
      'Para quem já tentou ganhar dinheiro online mas só encontrou golpes'
    ],
    specialNotice: 'Este curso ensina ferramentas e métodos reais, mas ganhar dinheiro exige dedicação e esforço. Desconfie de quem promete ganhos rápidos e fáceis.'
  }
];

export const CHAPTERS: Chapter[] = [
  { id: 0, title: 'Introdução: O Cenário no Brasil', subtitle: 'Dados alarmantes e comportamento preventivo', tag: 'Panorama' },
  { id: 1, title: 'Número Clonado e SIM Swapping', subtitle: 'Como criminosos sequestram sua linha telefônica', tag: 'Clonagem' },
  { id: 2, title: '"Oi Mãe, Troquei de Número"', subtitle: 'O golpe de personificação de familiares', tag: 'Fraude Familiar' },
  { id: 3, title: 'Golpe do Código de 6 Dígitos', subtitle: 'Central de pesquisas fakes e SMS interceptado', tag: 'Verificação' },
  { id: 4, title: 'Falso Suporte Técnico (WhatsApp e Banco)', subtitle: 'Selo verificado falso e centrais telefônicas modificadas', tag: 'Suporte Fake' },
  { id: 5, title: 'Links Falsos, Promoções e Phishing', subtitle: 'Promoções irresistíveis, taxas dos Correios e vagas de emprego fakes', tag: 'Links Falsos' },
  { id: 6, title: 'Sequestro via QR Code (WhatsApp Web)', subtitle: 'Vírus, links e falsos acessos de espelhamento', tag: 'Segurança Técnica' },
  { id: 7, title: 'A Nova Fronteira: IA e Deepfakes', subtitle: 'Vozes clonadas em áudios e golpes em tempo real', tag: 'Golpes com IA' },
  { id: 8, title: 'Protocolo de Resposta e Resumo de Defesa', subtitle: 'Quadro comparativo de golpes e plano de fuga pós-incidente', tag: 'Plano de Ação' }
];

export const INITIAL_CHECKLIST: SecurityScoreItem[] = [
  { id: '2fa', title: 'Ativar 2FA (Verificação em Duas Etapas)', subtitle: 'Proteção essencial contra sequestro e clonagem de conta.', completed: false },
  { id: 'biometrics', title: 'Configurar Biometria no App', subtitle: 'Bloqueie o acesso ao aplicativo por impressão digital ou reconhecimento facial.', completed: false },
  { id: 'hide_photo', title: 'Ocultar Foto de Perfil para Desconhecidos', subtitle: 'Evita que golpistas salvem sua foto de perfil para criar contas fakes.', completed: false },
  { id: 'blocks_groups', title: 'Bloquear Adição Automática em Grupos', subtitle: 'Configure para que apenas contatos possam te adicionar a grupos, evitando novos golpes.', completed: false },
  { id: 'sim_pin', title: 'Configurar PIN do Chip (SIM Card)', subtitle: 'Evita o sequestro da linha (SIM Swapping) se roubarem seu celular fisicamente.', completed: false },
  { id: 'family_secret', title: 'Combinar uma Senha Familiar Secreta', subtitle: 'Uma palavra-chave simples conhecida apenas por parentes para situações de urgência real.', completed: false }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    senderName: '+55 11 98888-2233 (Número Desconhecido)',
    messageText: 'Oi! Sou o suporte técnico do WhatsApp. Detectamos um acesso não autorizado na sua conta. Enviamos um SMS com 6 dígitos de segurança para o seu celular. Por favor, me informe esses números rapidamente para que possamos bloquear o invasor.',
    scamWeapon: 'authority',
    options: [
      { label: 'Informar o código de 6 dígitos que chegou no SMS.', isCorrect: false, explanation: 'Incorreto! O código de 6 dígitos recebido por SMS é o token de autenticação que permite registrar o WhatsApp em um novo dispositivo. NUNCA revele esse código.' },
      { label: 'Desconfiar, bloquear o número e ligar para o celular de quem supostamente enviou se fosse o caso.', isCorrect: true, explanation: 'Correto! O suporte oficial do WhatsApp nunca entra em contato pedindo códigos de segurança de 6 dígitos recebidos por SMS. Trata-se de uma tentativa de clonagem.' },
      { label: 'Excluir a mensagem e ignorar.', isCorrect: false, explanation: 'Parcialmente seguro, mas o correto é ativamente desconfiar, bloquear e verificar suas configurações de segurança (2FA).' }
    ],
    points: 15
  },
  {
    id: 'q2',
    senderName: 'Filho (com foto correta, mas número diferente)',
    messageText: 'Mãe, meu celular antigo caiu no chão e quebrou todo o visor. Estou usando temporariamente este número provisório. Você consegue pagar uma conta urgente hoje no valor de R$ 1.250 para um fornecedor? Meu aplicativo do banco não está validando neste celular novo e eu te pago de volta amanhã cedo.',
    scamWeapon: 'urgency',
    options: [
      { label: 'Efetuar o PIX com urgência para ajudar o filho.', isCorrect: false, explanation: 'Incorreto! Fazer o PIX sem confirmar a voz ou vídeo do familiar é o maior erro no golpe do novo número.' },
      { label: 'Fazer uma chamada de vídeo para o novo número para ver o rosto dele ou ligar para o número antigo do seu filho para confirmar.', isCorrect: true, explanation: 'Correto! Sempre exija ouvir a voz ou ver o rosto por vídeo antes de transferir dinheiro para um "novo número".' },
      { label: 'Responder dizendo que não tem dinheiro no momento e perguntar se pode ser amanhã.', isCorrect: false, explanation: 'Seguro financeiramente, mas o mais prudente é investigar ligando no número oficial antigo do familiar.' }
    ],
    points: 20
  },
  {
    id: 'q3',
    senderName: 'Atendimento Banco X',
    messageText: 'ALERTA DE SEGURANÇA: Identificamos uma transação suspeita de R$ 4.500 no seu cartão em uma loja de departamento. Para cancelar essa compra e evitar o débito na sua conta, clique no link abaixo imediatamente ou responda SIM.',
    scamWeapon: 'fear',
    options: [
      { label: 'Clicar no link imediatamente para evitar o prejuízo de R$ 4.500.', isCorrect: false, explanation: 'Incorreto! O link leva a sites fakes que roubam dados bancários ou instalam vírus. Nunca clique em links de alertas urgentes.' },
      { label: 'Entrar em contato com o banco ligando para o telefone oficial contido no verso do seu cartão físico.', isCorrect: true, explanation: 'Correto! Bancos não enviam links para cancelamento de transações suspeitas dessa forma. Sempre verifique ligando no telefone de atendimento oficial.' },
      { label: 'Responder "Não fui eu" na esperança de cancelarem a compra.', isCorrect: false, explanation: 'Incorreto! Responder confirma ao golpista que seu número está ativo, o que gera mais tentativas de golpes.' }
    ],
    points: 20
  }
];

export const SIMULATED_SCENARIOS: SimulatedScenario[] = [
  {
    id: 'sc1',
    title: 'O Falso Agente da Operadora',
    difficulty: 'médio',
    description: 'Você recebe uma mensagem de uma pessoa se passando por um técnico da sua operadora (Vivo, Claro, TIM) avisando que sua antena de celular passará por reposicionamento técnico.',
    messages: [
      { id: 'm1', sender: 'scammer', senderName: 'Suporte Operadora', text: 'Olá! Sou o especialista técnico Marcos da equipe de redes. Conforme o cronograma de segurança 2026, estamos atualizando a frequência de sinal na sua região.', time: '14:20' },
      { id: 'm2', sender: 'scammer', senderName: 'Suporte Operadora', text: 'Para garantir que sua internet não seja cortada nas próximas 24 horas, preciso que você me confirme o código PIN de validação enviado por SMS agora mesmo.', time: '14:21' }
    ],
    correctActions: [
      { text: 'Passar o código recebido para não perder o sinal', actionType: 'verify', isCorrect: false, explanation: 'Dar o código de verificação permite ao golpista portar sua linha (SIM Swap) ou sequestrar sua conta do WhatsApp.' },
      { text: 'Bloquear e ligar para a Central Oficial da Operadora (*144, etc)', actionType: 'block', isCorrect: true, explanation: 'Excelente! Operadoras nunca entram em contato via WhatsApp solicitando códigos confidenciais enviados por SMS.' },
      { text: 'Solicitar uma foto da credencial do técnico', actionType: 'share', isCorrect: false, explanation: 'Golpistas têm credenciais fakes prontas para enganar vítimas mais atentas. O melhor é bloquear e falar pelos canais oficiais.' }
    ]
  }
];

/* ============================================================================
   PIX AND DIGITAL BANKS CHAPTER DEFINITIONS & TRAINING ENGINES
   ============================================================================ */
export const CHAPTERS_PIX: Chapter[] = [
  { id: 0, title: 'Introdução: Golpes do Pix e Bancos Digitais', subtitle: 'A rapidez das fraudes instantâneas', tag: 'Pix 2026' },
  { id: 1, title: 'Falso Comprovante de Pix (Agendado)', subtitle: 'O perigo do print do celular', tag: 'Recibos Fakes' },
  { id: 2, title: 'QR Code Falso e Faturas Frias', subtitle: 'Adesivos físicos e faturas digitais piratas', tag: 'Códigos Suspeitos' },
  { id: 3, title: 'Falso Funcionário do Banco', subtitle: 'A farsa da ligação da central de segurança', tag: 'Suporte Falso' },
  { id: 4, title: 'Golpe do Pix Errado', subtitle: 'Ativação do MED e devoluções para desconhecidos', tag: 'Fraude do Envio' },
  { id: 5, title: 'Sequestro Virtual e Deepfake de Voz', subtitle: 'Pânico e vozes clonadas por IA', tag: 'Engenharia Social' },
  { id: 6, title: 'Golpe do CPF Cancelado', subtitle: 'Mensagens falsas de órgãos públicos', tag: 'Falsidade Fiscal' },
  { id: 7, title: 'Como Verificar Comprovantes Reais', subtitle: 'Guia visual: Comprovante REAL vs FALSO', tag: 'Análise de Recibos' },
  { id: 8, title: 'Como Bloquear o Banco Rapidamente', subtitle: 'Os canais de emergência e o MED 2.0', tag: 'Segurança e MED' },
  { id: 9, title: 'O Que Fazer Após Cair em um Golpe', subtitle: 'Plano de ação imediato em 7 passos', tag: 'Pós-Golpe' },
  { id: 10, title: 'Gancho Final: IA e Fraudes em 2026', subtitle: 'Como os golpistas usam vozes clonadas e rostos', tag: 'Inteligência Artificial' },
  { id: 11, title: 'Página Final: Resumo & CTA', subtitle: 'As 7 regras de ouro contra golpes de Pix', tag: 'Fechamento' }
];

export const INITIAL_CHECKLIST_PIX: SecurityScoreItem[] = [
  { id: 'pix_notif', title: 'Ativar Alertas Instantâneos Push/SMS', subtitle: 'Certifique-se de receber notificação do banco oficial para toda transação recebida.', completed: false },
  { id: 'pix_statement', title: 'Nunca Confiar em Prints: Sempre Olhar Saldo', subtitle: 'Crie o hábito mecânico de checar o extrato líquido dentro do seu app do banco.', completed: false },
  { id: 'pix_phys_check', title: 'Examinar QR Codes em Mesas Físicas', subtitle: 'Toque com o dedo antes de pagar em restaurantes para certificar de que não há etiqueta colada.', completed: false },
  { id: 'pix_dda', title: 'Ativar o DDA Bancário no Seu App', subtitle: 'Mecanismo que projeta boletos e faturas emitidas de forma lícita sob seu CPF.', completed: false },
  { id: 'pix_limits', title: 'Configurar Limites Rigorosos Noturnos', subtitle: 'Diminua os patamares padrão de transferência do Pix entre de noite e de madrugada.', completed: false }
];

export const QUIZ_QUESTIONS_PIX: QuizQuestion[] = [
  {
    id: 'qp1',
    senderName: 'Sérgio OLX Comprador (Número Privado)',
    messageText: 'Pronto, irmão! Já agendei a transferência do Pix de R$ 1.800 da compra da sua TV. Segue o comprovante em anexo. Estou enviando agora mesmo um motoboy do aplicativo dele para recolher a TV aí com pressa. Libera o item para ele?',
    scamWeapon: 'urgency',
    options: [
      { label: 'Entregar a TV ao motoboy, já que o comprovante foi emitido de forma limpa pelo banco dele.', isCorrect: false, explanation: 'Incorreto! Um agendamento de Pix pode ser livremente cancelado no aplicativo antes da data de liquidação. Nunca entregue bens com agendamentos!' },
      { label: 'Recusar a entrega, carregar o saldo do seu banco e esclarecer que a mercadoria só sai após a liquidação definitiva no extrato.', isCorrect: true, explanation: 'Excelente! Pix agendado não assegura o trânsito do dinheiro. O comprador pode cancelar o Pix em 2 cliques após receber o objeto.' },
      { label: 'Pedir que o motoboy espere no local e verificar se o Pix cai após ele ir embora.', isCorrect: false, explanation: 'Parcialmente arriscado. No instante em que o motoboy sai de perto com a mercadoria, o golpe é consumado.' }
    ],
    points: 20
  },
  {
    id: 'qp2',
    senderName: 'QR Code Impresso na Mesa do Restaurante',
    messageText: 'Ao ler o código QR no suporte de mesa acrílico de um bistrô de nome "Sopa e Massa", a tela de confirmação do banco exibe como recebedor o CPF de "Gabriel Souza" com instituição no banco digital.',
    scamWeapon: 'none',
    options: [
      { label: 'Proceder com a transferência digitando a senha, já que o QR Code estava fisicamente exposto na mesa oficial.', isCorrect: false, explanation: 'Incorreto! Quadrilhas sobrepõem adesivos falsos com seus próprios QR Codes por cima dos suportes de mesa genuínos das lojas.' },
      { label: 'Deter o pagamento imediato e dirigir-se diretamente ao caixa físico para alertá-los e quitar por lá de forma fidedigna.', isCorrect: true, explanation: 'Perfeito! Se o restaurante é um ponto comercial (PJ), a conta final de destino deve listar a Razão Social ou CNPJ correspondente ao comércio.' },
      { label: 'Concluir a transferência para evitar constranger o estabelecimento ou atrasar sua viagem.', isCorrect: false, explanation: 'Incorreto! Concluir a transferência vai enviar seu dinheiro direto para criminosos.' }
    ],
    points: 20
  },
  {
    id: 'qp3',
    senderName: 'Atendimento Faturas Net (FALSO)',
    messageText: 'EVITE O CANCELAMENTO SUSPENSO: Fatura pendente de telefonia móvel. Efetue a compensação rápida via Pix escaneando o QR Code do arquivo eletrônico com desconto promocional de 30%.',
    scamWeapon: 'fear',
    options: [
      { label: 'Escanear o QR Code Pix e pagar logo para obter o desconto de 30% e evitar o bloqueio da linha.', isCorrect: false, explanation: 'Incorreto! Faturas falsas enviadas via e-mails com domínios suspeitos são o Phishing mais clássico de boletos frios.' },
      { label: 'Logar no portal de clientes ou no aplicativo oficial do provedor (Meu Vivo, Minha Claro etc) e validar o histórico por canais internos.', isCorrect: true, explanation: 'Magnífico! Sempre liquide suas faturas extraindo a chave Pix direto das plataformas oficiais de segurança do provedor.' }
    ],
    points: 15
  }
];

export const SIMULATED_SCENARIOS_PIX: SimulatedScenario[] = [
  {
    id: 'scp1',
    title: 'A Negociação do Computador com Pix Agendado',
    difficulty: 'médio',
    description: 'Você recebe prints e mensagens de um interessado na compra do seu notebook usado, alegando que o aplicativo bancário programou a ordem de transferência para o dia seguinte por restrição de horário térmico.',
    messages: [
      { id: 'mp1', sender: 'scammer', senderName: 'Comprador Notebook', text: 'Cara, acabei de rodar a transferência de R$ 2.200 do notebook aqui no Nubank, mas deu aviso que por ser fora de horário comercial ele agendou pramanhã cedinho.', time: '20:15' },
      { id: 'mp2', sender: 'scammer', senderName: 'Comprador Notebook', text: 'Olha o comprovante emitido! Pode liberar a entrega para meu primo que está indo de carro buscar aí na sua rua agora? Estou precisando urgente dele pro trabalho de faculdade.', time: '20:16' }
    ],
    correctActions: [
      { text: 'Concordar e entregar o notebook confiando na foto do comprovante enviado', actionType: 'verify', isCorrect: false, explanation: 'Incorre em perda total do notebook. O comprador vai cancelar o agendamento no mesmo instante em que obter o eletrônico.' },
      { text: 'Rejeitar a entrega, esclarecendo que o equipamento só será repassado após a efetiva compensação definitiva em conta', actionType: 'block', isCorrect: true, explanation: 'Fantástico! Nunca se deixa levar por apelos fictícios de pressões de faculdade ou trabalho.' },
      { text: 'Pedir que o primo dele te transfira R$ 10 de sinal no aplicativo para dar fé na negociação', actionType: 'call', isCorrect: false, explanation: 'Fraudes pagam R$ 10 de sinal com prazer apenas para roubar o notebook de R$ 2.200. Só confie no recebimento completo do crédito no saldo líquido.' }
    ]
  }
];

/* ============================================================================
   PHISHING AND FAKE LINKS CHAPTER DEFINITIONS & TRAINING ENGINES
   ============================================================================ */
export const CHAPTERS_PHISHING: Chapter[] = [
  { id: 0, title: 'Introdução: O Fenômeno do Phishing', subtitle: 'Pescaria digital e golpes em massa', tag: 'Phishing' },
  { id: 1, title: 'SMS Falso (Smishing)', subtitle: 'A farsa da encomenda taxada e dos pontos Nubank', tag: 'SMS' },
  { id: 2, title: 'E-mail Falso', subtitle: 'Alertas de segurança fakes e boletos clonados', tag: 'E-mail' },
  { id: 3, title: 'Rastreamento Falso de Encomenda', subtitle: 'SMS de Correios e golpes de transportadoras', tag: 'Encomendas' },
  { id: 4, title: 'Promoções Falsas', subtitle: 'Descontos absurdos em sites clones das redes sociais', tag: 'Ofertas' },
  { id: 5, title: 'Raspadinha Pix', subtitle: 'Prêmios fáceis e roubo de dados no WhatsApp', tag: 'Giro Premiado' },
  { id: 6, title: 'Sites Clonados', subtitle: 'A ilusão perfeita das páginas copiadas', tag: 'Sites Clones' },
  { id: 7, title: 'Como Conferir se um Link (URL) é Seguro', subtitle: 'Desmistificando a estrutura do endereço', tag: 'Análise de URL' },
  { id: 8, title: 'Como Verificar o Cadeado do Navegador', subtitle: 'O mito do HTTPS e seguranças reais', tag: 'Mito do Cadeado' },
  { id: 9, title: 'Como Não Instalar Vírus', subtitle: 'Formas de infecção e prevenção ativa', tag: 'Prevenção de Malware' },
  { id: 10, title: 'Sites Oficiais dos Serviços Mais Usados', subtitle: 'Quadro de referências de endereços corretos', tag: 'Favoritos Oficiais' },
  { id: 11, title: 'Gancho Final: IA e Fraudes em 2026', subtitle: 'Como os criminosos usam IA para golpes hiper-humanos', tag: 'Afronta de IA 2026' },
  { id: 12, title: 'Página Final: Resumo & CTA', subtitle: 'As 7 regras de ouro contra links falsos', tag: 'Conselho Protetor' }
];

export const CHAPTERS_PRIVACY: Chapter[] = [
  { id: 0, title: 'Introdução: Blindagem Básica', subtitle: 'O cenário de senhas no Brasil', tag: 'Intro' },
  { id: 1, title: 'Como Criar Senhas Fortes', subtitle: 'Frases que fazem sentido para você', tag: 'Senhas' },
  { id: 2, title: 'Erros Que Colocam Você em Risco', subtitle: 'Os 10 pecados digitais', tag: 'Erros' },
  { id: 3, title: 'Autenticação em Duas Etapas (2FA)', subtitle: 'Proteja suas contas hoje', tag: '2FA' }
];

export const INITIAL_CHECKLIST_PRIVACY: SecurityScoreItem[] = [
  { id: '2fa_active', title: 'Ativar 2FA em e-mails e redes sociais', subtitle: 'A proteção mais importante.', completed: false },
  { id: 'diff_pass', title: 'Senhas únicas para cada conta', subtitle: 'Nunca reutilize senhas.', completed: false },
  { id: 'mgr_pass', title: 'Instalar gerenciador de senhas', subtitle: 'O cofre digital.', completed: false }
];

export const QUIZ_QUESTIONS_PRIVACY: QuizQuestion[] = [];

export const INITIAL_CHECKLIST_PHISHING: SecurityScoreItem[] = [
  { id: 'ph_domain', title: 'Confirmar Domínio Oficias', subtitle: 'Observe minuciosamente erros ortográficos de URL no seu navegador (ex: zer0 no lugar de o).', completed: false },
  { id: 'ph_urgency', title: 'Ignore Senso de Urgência em Mensagens', subtitle: 'Desconfie de bloqueios imediatos anunciados em 24h/48h ou perdas repentinas de pontos.', completed: false },
  { id: 'ph_sender', title: 'Verificar Endereço de E-mail de Origem', subtitle: 'Nunca confie apenas no nome do remetente. Examine o domínio real do remetente.', completed: false },
  { id: 'ph_direct_entry', title: 'Acessar Websites por Digitação Direta', subtitle: 'Evite clicar em botões como "Atualizar Pagamento" de e-mails. Entre direto digitando no navegador.', completed: false },
  { id: 'ph_anti_pass', title: 'Nunca Informe Senhas por Links', subtitle: 'Nenhum banco envia links ou e-mails solicitando digitação de senhas, CPF ou tokens.', completed: false }
];

export const QUIZ_QUESTIONS_PHISHING: QuizQuestion[] = [
  {
    id: 'qph1',
    senderName: 'SMS de CorreiosTaxa (Número Desconhecido)',
    messageText: 'LOGÍSTICA BR: Sua encomenda internacional foi fiscalizada e taxada pela alfândega. Efetue o pagamento da taxa de R$ 42,90 nas próximas 12 horas para liberação da entrega: www.correios-fiscalizacao0.net/pagar',
    scamWeapon: 'urgency',
    options: [
      { label: 'Efetuar o pagamento via Pix pelo link para receber a encomenda de forma rápida.', isCorrect: false, explanation: 'Incorreto! Os Correios não cobram taxas alfandegárias enviando links promocionais ou de cobrança por SMS com domínios suspeitos.' },
      { label: 'Desconfiar do link, não clicar e acessar diretamente a área oficial "Minhas Importações" no portal legítimo dos Correios com seu login/CPF.', isCorrect: true, explanation: 'Perfeito! No portal oficial "Minhas Importações" você consegue averiguar e liquidar tarifas lícitas com total garantia de acurácia.' },
      { label: 'Ignorar a mensagem e bloquear o remetente.', isCorrect: false, explanation: 'É um procedimento prudente e seguro, porém a resposta mais assertiva para validação é checar direto no portal dos Correios.' }
    ],
    points: 20
  },
  {
    id: 'qph2',
    senderName: 'E-mail do BB (FALSO)',
    messageText: 'Prezado cliente, identificamos uma transação suspeita e seu BB-Token foi suspenso. Para habilitá-lo, atualize suas credenciais clicando no botão [VERIFICAR IDENTIDADE] ou seu acesso será desativado em 24h.',
    scamWeapon: 'fear',
    options: [
      { label: 'Clicar no botão para regularizar a pendência do token e evitar complicação de bloqueios no banco.', isCorrect: false, explanation: 'Incorreto! Bancos nunca solicitam chaves de token, dados confidenciais ou senhas de acesso via links recebidos por e-mail.' },
      { label: 'Analisar se o remetente real tem domínio oficial, fechar o e-mail sem clicar no link e abrir o app principal por sua própria conta para verificar mensagens lícitas.', isCorrect: true, explanation: 'Excelente! Jamais siga solicitações de recadastro ou ativação de dispositivos móveis vindas de links em e-mails.' }
    ],
    points: 20
  },
  {
    id: 'qph3',
    senderName: 'WhatsApp de Transportadora (FALSO)',
    messageText: 'Olá! Identificamos que sua entrega não pôde ser efetuada por problemas no endereço. Reagende agora preenchendo seu CPF e endereço atualizado no link: www.totalexpress-reagendar.com',
    scamWeapon: 'urgency',
    options: [
      { label: 'Fornecer os dados e clicar no link imediatamente para evitar que o pacote retorne e eu perca a compra.', isCorrect: false, explanation: 'Incorreto! Transportadoras reais não pedem CPF de forma avulsa por WhatsApp e o site "totalexpress-reagendar.com" é fictício.' },
      { label: 'Ignore o contato de número desconhecido e consulte o rastreamento direto no app de compras oficial onde realizou o pedido.', isCorrect: true, explanation: 'Perfeito! A verificação direto na fonte oficial do e-commerce é a única conduta segura contra fraudes de entrega.' }
    ],
    points: 20
  },
  {
    id: 'qph4',
    senderName: 'Anúncio Patrocinado - Instagram (FALSO)',
    messageText: '🔥 MEGA LIQUIDAÇÃO MAGAZINE LUIZA: Smart TV 55" 4K por R$ 899! iPhone 15 por R$ 1.299! Promoção válida apenas HOJE! Adquira antes de esgotar clicando em Comprar Agora.',
    scamWeapon: 'urgency',
    options: [
      { label: 'Clicar e realizar a compra o quanto antes devido ao desconto imperdível.', isCorrect: false, explanation: 'Incorreto! Descontos ultra-generosos que beiram o absurdo (ex: TV de R$ 3.300 por R$ 899) em perfis de redes sociais modificados são quase sempre clonagem e golpe.' },
      { label: 'Desconfiar do preço, ignorar o post e ir ao site oficial "magazineluiza.com.br" digitando o endereço diretamente no navegador.', isCorrect: true, explanation: 'Excelente! Nunca compre por links patrocinados desconhecidos. Sempre pesquise os canais oficiais lícitos das marcas.' }
    ],
    points: 20
  },
  {
    id: 'qph5',
    senderName: 'Corrente WhatsApp - "Mercado Livre Presentes" (FALSO)',
    messageText: 'Olha que incrível! O Mercado Livre está dando prêmios em dinheiro de aniversário! Acabei de raspar minha raspadinha na tela e ganhei um Pix de R$ 500! Raspe você também: www.mercadolivre-presente-aniversario.com/raspar',
    scamWeapon: 'urgency',
    options: [
      { label: 'Preencher meu nome, a chave Pix e compartilhar com 5 grupos do WhatsApp para validar a liberação do prêmio de R$ 500.', isCorrect: false, explanation: 'Incorreto! Empresas não doam Pix sem contrapartida técnica e a obrigação de compartilhar com cinco contatos é o vírus de propagação do golpe.' },
      { label: 'Identificar a fraude de imediato, alertar o familiar que te enviou que aquilo constitui um golpe virtual perigoso e não compartilhar o link.', isCorrect: true, explanation: 'Soberbo! Romper a corrente de compartilhamento e educar o familiar protege dezenas de outras pessoas vulneráveis contra roubos de dados.' }
    ],
    points: 20
  }
];

export const SIMULATED_SCENARIOS_PHISHING: SimulatedScenario[] = [
  {
    id: 'scph1',
    title: 'O Falso Reembolso e Cadastro de Pontos Nubank',
    difficulty: 'fácil',
    description: 'Você recebe um SMS alarmante alegando que seus pontos Nubank acumulados expirarão amanhã cedo, com um link direcionando para um suposto cashback no app de fidelidade.',
    messages: [
      { id: 'mph1', sender: 'scammer', senderName: 'NuRecompensas', text: 'ALERTA NUBANK: Seus 48.750 pontos Nubank expiram AMANHÃ! Resgate agora em dinheiro de volta ou milhas aéreas antes que perca tudo: www-nu-rewards-troca.com', time: '10:04' },
      { id: 'mph2', sender: 'scammer', senderName: 'NuRecompensas', text: 'Promoção válida exclusivamente para resgates feitos pelo canal web nas próximas horas.', time: '10:05' }
    ],
    correctActions: [
      { text: 'Clicar no hiperlink enviado para fazer login com seu CPF e senha e transferir seus pontos antes de sumirem', actionType: 'verify', isCorrect: false, explanation: 'Isso é phishing. O site falso registrará seu login, CPF e senha de acesso, culminando no roubo integral da sua conta Nubank.' },
      { text: 'Rejeitar a mensagem, bloquear o remetente e entrar no aplicativo oficial do Nubank para consultar suas milhas e benefícios', actionType: 'block', isCorrect: true, explanation: 'Excepcional! Nenhum SMS de operadora ou banco que induza pressões irrevogáveis de expiração deve ser confiado. Verifique apenas nas dependências do app oficial.' }
    ]
  }
];

