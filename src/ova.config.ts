export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 27,
  slug: "ova-27-detector-phishing",
  titulo: "Detector de Phishing (“É Cilada ou Seguro?”)",
  tituloCurto: "Detector de Phishing",
  subtitulo: "Analise e-mails e mensagens e clique nos indícios de golpe.",
  disciplina: "Segurança da Informação",
  disciplinasVinculadas: ["Segurança da Informação", "Redes de Computadores"],
  descricao:
    "Simulador com telas fictícias de e-mails e mensagens em que o estudante clica nos indícios de golpe (domínio falso, urgência, link suspeito) e decide se é cilada ou seguro.",
  objetivos: [
    "Reconhecer características típicas de phishing.",
    "Analisar domínios e links suspeitos.",
    "Adotar procedimentos seguros diante de mensagens suspeitas.",
    "Compreender a engenharia social.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-27-detector-phishing",
}
