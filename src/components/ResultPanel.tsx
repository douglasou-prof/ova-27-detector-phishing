import { EyeOff, MousePointerClick, Search } from 'lucide-react'
import { Feedback } from './ui'
import type { AnswerResult, PhishingMessage } from './messages'

export function ResultPanel({ message, result }: { message: PhishingMessage; result: AnswerResult }) {
  const found = message.clues.filter((clue) => result.found.includes(clue.partId))
  const missed = message.clues.filter((clue) => !result.found.includes(clue.partId))
  const falseClicks = result.falseClicks.map((partId) => message.labels[partId] ?? partId)

  const title = result.correct
    ? message.phishing
      ? 'Você acertou: é cilada!'
      : 'Você acertou: é seguro!'
    : message.phishing
      ? 'Você errou: era uma cilada!'
      : 'Você errou: era uma mensagem segura!'

  return (
    <Feedback status={result.correct ? 'correct' : 'wrong'} title={title}>
      <p>{message.explanation}</p>

      <div className="mt-2 space-y-2">
        {found.length > 0 ? (
          <div>
            <p className="flex items-center gap-1.5 font-extrabold">
              <Search size={14} aria-hidden="true" /> Indícios que você encontrou
            </p>
            <ul className="mt-1 space-y-1">
              {found.map((clue) => (
                <li key={clue.partId} className="rounded-lg bg-white/70 px-2 py-1">
                  <span className="font-bold">{clue.label}:</span> {clue.why}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {missed.length > 0 ? (
          <div>
            <p className="flex items-center gap-1.5 font-extrabold">
              <EyeOff size={14} aria-hidden="true" /> Indícios que passaram
            </p>
            <ul className="mt-1 space-y-1">
              {missed.map((clue) => (
                <li key={clue.partId} className="rounded-lg bg-white/70 px-2 py-1">
                  <span className="font-bold">{clue.label}:</span> {clue.why}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {falseClicks.length > 0 ? (
          <div>
            <p className="flex items-center gap-1.5 font-extrabold">
              <MousePointerClick size={14} aria-hidden="true" /> Cliques que não eram indícios
            </p>
            <p className="mt-1 rounded-lg bg-white/70 px-2 py-1">{falseClicks.join(', ')}.</p>
          </div>
        ) : null}

        <p className="font-black">
          +{result.points} pontos nesta mensagem
          {result.correct ? '' : ' (a decisão errada custou 4 pontos)'}
        </p>
      </div>
    </Feedback>
  )
}
