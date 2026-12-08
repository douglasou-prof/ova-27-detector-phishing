export type Channel = 'email' | 'sms' | 'whatsapp'

export type Clue = {
  partId: string
  label: string
  why: string
}

export type PhishingMessage = {
  id: string
  channel: Channel
  senderName: string
  senderAddress: string
  date: string
  subject?: string
  greeting?: string
  paragraphs: string[]
  link?: { text: string; url: string }
  attachment?: { name: string; detail: string }
  signature: string
  phishing: boolean
  clues: Clue[]
  explanation: string
  labels: Record<string, string>
}

export type Decision = 'phishing' | 'safe'

export type AnswerResult = {
  decision: Decision
  correct: boolean
  found: string[]
  falseClicks: string[]
  points: number
}

export const CHANNEL_LABEL: Record<Channel, string> = {
  email: 'E-mail',
  sms: 'SMS',
  whatsapp: 'WhatsApp',
}

export const MESSAGES: PhishingMessage[] = [
  {
    id: 'm1',
    channel: 'email',
    senderName: 'Suporte IFPR',
    senderAddress: 'suporte@ifpr-seguranca.com',
    date: 'Hoje, 08:12',
    subject: 'URGENTE: sua conta será bloqueada em 24 horas',
    greeting: 'Prezado cliente,',
    paragraphs: [
      'Notamos que seus dados cadastrais estão desatualizados em nosso sistema.',
      'Para evitar o bloqueio permanente da conta, confirme sua senha atual e o código de 6 dígitos que acabou de chegar no seu celular.',
    ],
    link: { text: 'Confirmar meus dados agora', url: 'http://ifpr.edu.br.verificacao-login.net/redefinir' },
    signature: 'Equipe de Segurança · IFPR',
    phishing: true,
    clues: [
      {
        partId: 'sender',
        label: 'Domínio falso',
        why: 'O endereço ifpr-seguranca.com imita o nome do IFPR, mas o domínio oficial é ifpr.edu.br. Golpistas registram domínios parecidos para enganar.',
      },
      {
        partId: 'subject',
        label: 'Urgência',
        why: 'A ameaça de bloqueio em 24 horas é uma pressão para você agir sem pensar. É uma técnica clássica de engenharia social.',
      },
      {
        partId: 'greeting',
        label: 'Saudação genérica',
        why: '“Prezado cliente” não usa seu nome. Uma instituição que tem seu cadastro sabe como você se chama.',
      },
      {
        partId: 'p1',
        label: 'Pedido de senha',
        why: 'Nenhum suporte legítimo pede sua senha ou o código de verificação. Quem pede esses dados quer entrar na sua conta.',
      },
      {
        partId: 'link',
        label: 'Link suspeito',
        why: 'O domínio real do link é verificacao-login.net. O trecho ifpr.edu.br antes do ponto é só um subdomínio criado para enganar.',
      },
    ],
    explanation:
      'É phishing: o remetente usa um domínio parecido com o oficial, cria urgência, trata você de forma genérica e pede senha e código. O link ainda leva para um site falso que imita o IFPR.',
    labels: {
      sender: 'Remetente e domínio',
      subject: 'Assunto',
      greeting: 'Saudação',
      p0: 'Primeiro parágrafo',
      p1: 'Segundo parágrafo',
      link: 'Botão e endereço do link',
    },
  },
  {
    id: 'm2',
    channel: 'email',
    senderName: 'Biblioteca IFPR',
    senderAddress: 'biblioteca@ifpr.edu.br',
    date: 'Ontem, 16:40',
    subject: 'Lembrete de devolução: “Dom Casmurro”',
    greeting: 'Olá, Ana!',
    paragraphs: [
      'O livro “Dom Casmurro”, emprestado em 18/11, deve ser devolvido até 12/12.',
      'Se precisar renovar o empréstimo, entre no portal da biblioteca com seu login institucional.',
    ],
    link: { text: 'Acessar o portal da biblioteca', url: 'https://sigaa.ifpr.edu.br/biblioteca' },
    signature: 'Biblioteca do Campus Assis Chateaubriand',
    phishing: false,
    clues: [],
    explanation:
      'Mensagem legítima: vem do domínio oficial ifpr.edu.br, usa seu nome, não pede senha nem código e o link leva ao portal institucional (sigaa.ifpr.edu.br). Também não há urgência artificial.',
    labels: {
      sender: 'Remetente e domínio',
      subject: 'Assunto',
      greeting: 'Saudação',
      p0: 'Primeiro parágrafo',
      p1: 'Segundo parágrafo',
      link: 'Botão e endereço do link',
    },
  },
  {
    id: 'm3',
    channel: 'sms',
    senderName: 'Correios',
    senderAddress: '+55 41 99999-0102',
    date: 'Hoje, 07:55',
    paragraphs: [
      'Seu pacote IFPR123456BR está retido na alfândega e será devolvido em 24 horas.',
      'Pague a taxa de liberação de R$ 4,90 e acompanhe a entrega.',
    ],
    link: { text: 'Pagar taxa agora', url: 'http://correios-entrega-brasil.xyz/taxa' },
    signature: 'Central de Entregas',
    phishing: true,
    clues: [
      {
        partId: 'sender',
        label: 'Número desconhecido',
        why: 'Os Correios não enviam cobranças por SMS a partir de um celular comum. O número não é um canal oficial de atendimento.',
      },
      {
        partId: 'p0',
        label: 'Medo e urgência',
        why: 'A ameaça de devolver o pacote em 24 horas pressiona você a pagar sem verificar. Golpes de entrega usam justamente essa pressa.',
      },
      {
        partId: 'link',
        label: 'Domínio estranho',
        why: 'O link usa o domínio correios-entrega-brasil.xyz, que não pertence aos Correios. O final .xyz é muito usado em golpes.',
      },
    ],
    explanation:
      'É phishing por SMS (smishing): o número não é oficial, a mensagem cria medo de perder o pacote e o link usa um domínio estranho (.xyz). Cobranças legítimas aparecem no site ou app oficial.',
    labels: {
      sender: 'Remetente (número)',
      p0: 'Primeira mensagem',
      p1: 'Segunda mensagem',
      link: 'Link de pagamento',
    },
  },
  {
    id: 'm4',
    channel: 'email',
    senderName: 'RH IFPR',
    senderAddress: 'rh.ifpr@gmail.com',
    date: 'Hoje, 09:30',
    subject: 'Comprovante de pagamento — abra com urgência',
    greeting: 'Prezado colaborador,',
    paragraphs: [
      'Segue em anexo o comprovante do seu ultimo pagamento, favor abrir com urgencia.',
      'O prazo para contestação termina hoje.',
    ],
    attachment: { name: 'comprovante_pagamento.zip', detail: '1,2 MB · arquivo compactado' },
    signature: 'Recursos Humanos',
    phishing: true,
    clues: [
      {
        partId: 'sender',
        label: 'Domínio errado',
        why: 'O setor de RH usaria um endereço @ifpr.edu.br, não um Gmail. Contas gratuitas são fáceis de criar em nome de qualquer setor.',
      },
      {
        partId: 'subject',
        label: 'Urgência',
        why: '“Abra com urgência” é uma pressão para você clicar antes de pensar. O prazo “termina hoje” é inventado para acelerar a decisão.',
      },
      {
        partId: 'greeting',
        label: 'Saudação genérica',
        why: '“Prezado colaborador” não usa seu nome. O RH tem seu cadastro e normalmente trata você pelo nome.',
      },
      {
        partId: 'attachment',
        label: 'Anexo perigoso',
        why: 'Arquivos .zip podem esconder programas maliciosos. Desconfie de anexos compactados ou executáveis que você não pediu.',
      },
      {
        partId: 'p0',
        label: 'Erros de português',
        why: '“ultimo” e “urgencia” estão sem acento. Erros de escrita são um sinal comum em mensagens de golpe.',
      },
    ],
    explanation:
      'É phishing: o RH não usaria um Gmail, o assunto pressiona, o texto tem erros e o anexo .zip pode esconder um programa malicioso. Confirme pagamentos apenas nos canais oficiais.',
    labels: {
      sender: 'Remetente e domínio',
      subject: 'Assunto',
      greeting: 'Saudação',
      p0: 'Primeiro parágrafo',
      p1: 'Segundo parágrafo',
      attachment: 'Anexo',
    },
  },
  {
    id: 'm5',
    channel: 'whatsapp',
    senderName: 'Prof. Carlos',
    senderAddress: '+55 41 98888-7766',
    date: 'Hoje, 10:02',
    paragraphs: [
      'Oi, tudo bem? É o professor Carlos. Perdi meu celular e estou usando este número novo.',
      'Preciso muito do código de 6 dígitos que acabou de chegar aí no seu WhatsApp. Pode me mandar? É urgente!',
    ],
    signature: 'Enviado pelo WhatsApp',
    phishing: true,
    clues: [
      {
        partId: 'sender',
        label: 'Número desconhecido',
        why: 'O número não está na sua agenda e o nome é só um contato salvo por quem envia. Golpistas se passam por professores, parentes e colegas.',
      },
      {
        partId: 'p0',
        label: 'História inventada',
        why: '“Perdi meu celular e estou usando um número novo” é uma desculpa comum para explicar por que o contato mudou de repente.',
      },
      {
        partId: 'p1',
        label: 'Pedido de código',
        why: 'O código de 6 dígitos é a chave da sua conta. Ninguém, nem professor nem suporte, deve pedir esse código. Com ele, o golpista assume seu WhatsApp.',
      },
    ],
    explanation:
      'É um golpe de engenharia social: o criminoso se passa por alguém conhecido, inventa uma história e pede o código de verificação. Com esse código, ele toma sua conta do WhatsApp.',
    labels: {
      sender: 'Remetente (número)',
      p0: 'Primeira mensagem',
      p1: 'Segunda mensagem',
    },
  },
  {
    id: 'm6',
    channel: 'email',
    senderName: 'Coordenação de Ensino',
    senderAddress: 'coordenacao.ensino@ifpr.edu.br',
    date: 'Hoje, 11:15',
    subject: 'Reunião do grêmio estudantil — sexta-feira, 14h',
    greeting: 'Olá, turma do 2º ano!',
    paragraphs: [
      'Lembrando que a reunião do grêmio estudantil será na sexta-feira, às 14h, na sala 12.',
      'A pauta está no mural da coordenação. Qualquer dúvida, responda este e-mail.',
    ],
    signature: 'Coordenação de Ensino · Campus Assis Chateaubriand',
    phishing: false,
    clues: [],
    explanation:
      'Mensagem legítima: vem de um domínio oficial, tem assunto claro, não pede dados pessoais nem senha, não traz anexos executáveis e pode ser confirmada na coordenação.',
    labels: {
      sender: 'Remetente e domínio',
      subject: 'Assunto',
      greeting: 'Saudação',
      p0: 'Primeiro parágrafo',
      p1: 'Segundo parágrafo',
    },
  },
]

export const MAX_SCORE = MESSAGES.reduce(
  (total, message) => total + (message.phishing ? 6 + message.clues.length * 2 : 6),
  0,
)
