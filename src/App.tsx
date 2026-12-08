import { useState } from 'react'
import {
  AlertTriangle,
  Ban,
  ChevronRight,
  Eye,
  FileArchive,
  Globe,
  KeyRound,
  Lightbulb,
  Link2,
  ListChecks,
  Lock,
  Mail,
  MousePointerClick,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trophy,
  User,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  GhostButton,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
} from './components/ui'
import { ovaConfig } from './ova.config'
import { MAX_SCORE, MESSAGES, type AnswerResult, type Decision } from './components/messages'
import { MessageCard, type Draft } from './components/MessageCard'
import { ResultPanel } from './components/ResultPanel'

const ALERTS = [
  {
    icon: Globe,
    title: 'Domínio parecido com o oficial',
    text: 'ifpr-seguranca.com imita o IFPR, mas o domínio oficial é ifpr.edu.br.',
  },
  {
    icon: AlertTriangle,
    title: 'Urgência, ameaça ou medo',
    text: '“Sua conta será bloqueada em 24h!” é pressão para agir sem pensar.',
  },
  {
    icon: User,
    title: 'Saudação genérica',
    text: '“Prezado cliente” em vez do seu nome é um sinal de disparo em massa.',
  },
  {
    icon: Link2,
    title: 'Link estranho',
    text: 'Confira o domínio real antes de clicar: ele fica antes da primeira barra.',
  },
  {
    icon: FileArchive,
    title: 'Anexo perigoso',
    text: 'Arquivos .exe, .zip ou anexos que você não pediu podem esconder vírus.',
  },
  {
    icon: KeyRound,
    title: 'Pedido de senha ou código',
    text: 'Ninguém legítimo pede sua senha ou o código de 6 dígitos do celular.',
  },
  {
    icon: Search,
    title: 'Erros de português',
    text: 'Acentuação errada e frases estranhas aparecem muito nos golpes.',
  },
]

const ACTIONS = [
  'Não clique no link nem baixe o anexo.',
  'Confira o domínio real da mensagem e do link.',
  'Reporte ao suporte de TI ou ao professor responsável.',
  'Ative a verificação em duas etapas (2FA) nas suas contas.',
  'Na dúvida, procure o setor por um canal oficial.',
]

export default function App() {
  const [index, setIndex] = useState(0)
  const [drafts, setDrafts] = useState<Record<string, Draft>>({})
  const [results, setResults] = useState<Record<string, AnswerResult>>({})
  const [showSummary, setShowSummary] = useState(false)

  const message = MESSAGES[index]
  const result = results[message.id]
  const answered = Boolean(result)
  const draft = drafts[message.id] ?? { found: [], false: [] }
  const answeredCount = Object.keys(results).length
  const score = Object.values(results).reduce((total, item) => total + item.points, 0)
  const correctCount = Object.values(results).filter((item) => item.correct).length
  const isLast = index === MESSAGES.length - 1

  const togglePart = (partId: string) => {
    if (answered) return
    const hasClue = message.clues.some((clue) => clue.partId === partId)
    setDrafts((current) => {
      const base = current[message.id] ?? { found: [], false: [] }
      const key: keyof Draft = hasClue ? 'found' : 'false'
      const list = base[key]
      const nextList = list.includes(partId) ? list.filter((id) => id !== partId) : [...list, partId]
      return { ...current, [message.id]: { ...base, [key]: nextList } }
    })
  }

  const answer = (decision: Decision) => {
    if (answered) return
    const found = draft.found
    const falseClicks = draft.false
    const clueCount = message.clues.length
    const correct = (decision === 'phishing') === message.phishing

    let points = correct ? 6 : -4
    points += found.length * 2
    points -= clueCount - found.length
    points -= falseClicks.length * 2
    points = Math.max(0, Math.min(6 + clueCount * 2, points))

    setResults((current) => ({
      ...current,
      [message.id]: { decision, correct, found, falseClicks, points },
    }))
  }

  const goNext = () => {
    if (isLast) {
      setShowSummary(true)
    } else {
      setIndex((current) => current + 1)
    }
  }

  const reiniciar = () => {
    setIndex(0)
    setDrafts({})
    setResults({})
    setShowSummary(false)
  }

  const jumpTo = (nextIndex: number) => {
    setIndex(nextIndex)
    setShowSummary(false)
  }

  return (
    <Layout>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-rose-100 text-rose-700">Bloco F · Segurança da Informação</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={MAX_SCORE} />
          <span className="chip bg-slate-100 text-slate-700">
            Respondidas: {answeredCount}/{MESSAGES.length}
          </span>
          <RestartButton onClick={reiniciar} />
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-brand-100 bg-white/80 px-4 py-3 text-xs font-semibold text-slate-600 shadow-soft">
        <MousePointerClick size={16} className="shrink-0 text-brand-600" aria-hidden="true" />
        <span>Clique nos elementos suspeitos (remetente, assunto, texto, link, anexo) para marcá-los.</span>
        <span className="hidden text-slate-400 sm:inline">·</span>
        <span>Depois decida:</span>
        <span className="chip bg-rose-100 text-rose-700">
          <ShieldAlert size={12} aria-hidden="true" /> É cilada
        </span>
        <span>ou</span>
        <span className="chip bg-emerald-100 text-emerald-700">
          <ShieldCheck size={12} aria-hidden="true" /> É seguro
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-4">
          {showSummary ? (
            <Card>
              <div className="py-2 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lift">
                  <Trophy size={30} aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-2xl font-black text-slate-900">Desafio concluído!</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Você fez <strong>{score}</strong> de {MAX_SCORE} pontos e acertou {correctCount} de {MESSAGES.length}{' '}
                  decisões.
                </p>

                <div className="mx-auto mt-4 max-w-md space-y-2 text-left">
                  {MESSAGES.map((item, position) => {
                    const itemResult = results[item.id]
                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2"
                      >
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                            itemResult?.correct ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                          }`}
                        >
                          {itemResult?.correct ? (
                            <ShieldCheck size={16} aria-hidden="true" />
                          ) : (
                            <ShieldAlert size={16} aria-hidden="true" />
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-extrabold text-slate-800">
                            {position + 1}. {item.senderName}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {item.phishing ? 'Era cilada' : 'Era seguro'} ·{' '}
                            {itemResult?.correct ? 'você acertou' : 'você errou'}
                          </p>
                        </div>
                        <span className="text-sm font-black text-slate-700">{itemResult?.points ?? 0} pts</span>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <PrimaryButton onClick={() => jumpTo(0)}>Revisar mensagens</PrimaryButton>
                  <GhostButton onClick={reiniciar}>
                    <RotateCcw size={16} aria-hidden="true" /> Recomeçar
                  </GhostButton>
                </div>
              </div>
            </Card>
          ) : (
            <Card>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <SectionTitle
                  icon={<Mail size={18} />}
                  title={`Mensagem ${index + 1} de ${MESSAGES.length}`}
                  hint="Clique nos indícios e depois decida"
                />
                <span className="chip bg-slate-100 text-slate-700">
                  {answered ? 'Resposta registrada' : 'Ainda não respondida'}
                </span>
              </div>

              <div className="mb-3">
                <Progress value={answeredCount} max={MESSAGES.length} label="Mensagens respondidas" />
              </div>

              <MessageCard
                message={message}
                number={index + 1}
                total={MESSAGES.length}
                draft={draft}
                answered={answered}
                onToggle={togglePart}
              />

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => answer('phishing')}
                  disabled={answered}
                  aria-label="Responder que esta mensagem é cilada"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-extrabold text-white shadow-lift transition hover:bg-rose-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ShieldAlert size={17} aria-hidden="true" /> É cilada
                </button>
                <button
                  type="button"
                  onClick={() => answer('safe')}
                  disabled={answered}
                  aria-label="Responder que esta mensagem é segura"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-extrabold text-white shadow-lift transition hover:bg-emerald-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ShieldCheck size={17} aria-hidden="true" /> É seguro
                </button>
              </div>

              <div className="mt-3">
                {result ? (
                  <ResultPanel message={message} result={result} />
                ) : (
                  <Hint>
                    Marque pelo menos um indício antes de decidir. Se a mensagem for legítima, não marque nada: clicar
                    em partes normais custa 2 pontos.
                  </Hint>
                )}
              </div>

              {result ? (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <PrimaryButton onClick={goNext}>
                    {isLast ? 'Ver resultado final' : 'Próxima mensagem'}
                    <ChevronRight size={16} aria-hidden="true" />
                  </PrimaryButton>
                  <span className="text-xs font-semibold text-slate-500">
                    +{result.points} pontos nesta mensagem
                  </span>
                </div>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {MESSAGES.map((item, position) => {
                  const itemResult = results[item.id]
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpTo(position)}
                      aria-label={`Ir para a mensagem ${position + 1}`}
                      className={`grid h-10 w-10 place-items-center rounded-lg text-xs font-black transition ${
                        position === index
                          ? 'bg-brand-600 text-white'
                          : itemResult
                            ? itemResult.correct
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {position + 1}
                    </button>
                  )
                })}
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <SectionTitle icon={<AlertTriangle size={18} />} title="Sinais de alerta" hint="O que observar em qualquer mensagem" />
            <ul className="space-y-2">
              {ALERTS.map((alert) => {
                const Icon = alert.icon
                return (
                  <li key={alert.title} className="flex items-start gap-2 rounded-xl bg-rose-50/70 px-3 py-2">
                    <Icon size={16} className="mt-0.5 shrink-0 text-rose-600" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-extrabold text-rose-900">{alert.title}</p>
                      <p className="text-[11px] leading-snug text-rose-800/80">{alert.text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Card>

          <Card>
            <SectionTitle icon={<ListChecks size={18} />} title="O que fazer" hint="Procedimentos seguros" />
            <ol className="space-y-2">
              {ACTIONS.map((action, position) => (
                <li key={action} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-100 text-[11px] font-black text-emerald-800">
                    {position + 1}
                  </span>
                  {action}
                </li>
              ))}
            </ol>
          </Card>

          <Card>
            <SectionTitle icon={<Eye size={18} />} title="Como ler um link" hint="O domínio real vem antes da primeira barra" />
            <p className="break-all rounded-xl bg-slate-900 px-3 py-2 font-mono text-[11px] leading-relaxed text-slate-200">
              http://<span className="rounded bg-emerald-400/20 px-0.5 text-emerald-300">ifpr.edu.br</span>
              <span className="rounded bg-rose-400/30 px-0.5 font-black text-rose-300">.verificacao-login.net</span>
              /redefinir
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
              O domínio real é <strong>verificacao-login.net</strong>. O trecho “ifpr.edu.br” é apenas um subdomínio
              inventado para dar aparência oficial.
            </p>
            <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-50 px-2 py-1.5 text-[11px] font-semibold text-amber-900">
              <Lock size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
              Cadeado e “https” não garantem que o site é confiável: golpistas também usam certificados.
            </p>
            <p className="mt-2 flex items-start gap-1.5 text-[11px] font-semibold text-slate-500">
              <Lightbulb size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
              Na dúvida, feche a mensagem e digite o endereço oficial você mesmo.
            </p>
            <p className="mt-2 flex items-start gap-1.5 text-[11px] font-semibold text-slate-500">
              <Ban size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
              Nunca encaminhe códigos de verificação para ninguém.
            </p>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
