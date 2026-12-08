import type { ReactNode } from 'react'
import { FileArchive, Link2, Mail, MessageCircle, Paperclip, Smartphone } from 'lucide-react'
import { CHANNEL_LABEL, type Channel, type PhishingMessage } from './messages'

export type Draft = { found: string[]; false: string[] }
export type MarkState = 'none' | 'found' | 'missed' | 'false'

const ACCENTS: Record<Channel, { bar: string; ring: string; icon: typeof Mail }> = {
  email: { bar: 'bg-brand-600', ring: 'border-brand-100', icon: Mail },
  sms: { bar: 'bg-sky-600', ring: 'border-sky-100', icon: Smartphone },
  whatsapp: { bar: 'bg-emerald-600', ring: 'border-emerald-100', icon: MessageCircle },
}

const STATE_STYLES: Record<MarkState, string> = {
  none: 'border-transparent hover:border-rose-200 hover:bg-rose-50/60',
  found: 'border-dashed border-rose-400 bg-rose-50/80',
  missed: 'border-dashed border-amber-400 bg-amber-50/70',
  false: 'border-dashed border-slate-300 bg-slate-50',
}

const STATE_BADGES: Record<Exclude<MarkState, 'none'>, { prefix: string; className: string }> = {
  found: { prefix: 'Indício', className: 'bg-rose-500 text-white' },
  missed: { prefix: 'Não visto', className: 'bg-amber-400 text-amber-950' },
  false: { prefix: 'Sem problema', className: 'bg-slate-200 text-slate-600' },
}

function Clickable({
  partId,
  description,
  markLabel,
  state,
  locked,
  onToggle,
  className = '',
  children,
}: {
  partId: string
  description: string
  markLabel?: string
  state: MarkState
  locked: boolean
  onToggle: (partId: string) => void
  className?: string
  children: ReactNode
}) {
  const badge = state === 'none' ? null : STATE_BADGES[state]

  return (
    <button
      type="button"
      onClick={() => onToggle(partId)}
      disabled={locked}
      aria-pressed={state === 'found'}
      aria-label={
        state === 'found'
          ? `Indício marcado em ${description}: ${markLabel}. Clique para desmarcar.`
          : state === 'missed'
            ? `Indício não marcado em ${description}: ${markLabel}.`
            : state === 'false'
              ? `${description} marcado sem problema. Clique para desmarcar.`
              : `Marcar ${description} como suspeito`
      }
      className={`block w-full rounded-lg border-2 px-2 py-1 text-left transition disabled:cursor-default ${STATE_STYLES[state]} ${className}`}
    >
      {children}
      {badge ? (
        <span
          className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${badge.className}`}
        >
          {badge.prefix}
          {markLabel ? <span className="normal-case tracking-normal">· {markLabel}</span> : null}
        </span>
      ) : null}
    </button>
  )
}

function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function MessageCard({
  message,
  number,
  total,
  draft,
  answered,
  onToggle,
}: {
  message: PhishingMessage
  number: number
  total: number
  draft: Draft
  answered: boolean
  onToggle: (partId: string) => void
}) {
  const accent = ACCENTS[message.channel]
  const ChannelIcon = accent.icon

  const stateFor = (partId: string): MarkState => {
    const clue = message.clues.find((item) => item.partId === partId)
    if (clue) {
      if (draft.found.includes(partId)) return 'found'
      return answered ? 'missed' : 'none'
    }
    return draft.false.includes(partId) ? 'false' : 'none'
  }

  const clueFor = (partId: string) => message.clues.find((item) => item.partId === partId)

  const part = (partId: string) => ({
    partId,
    description: message.labels[partId] ?? partId,
    markLabel: clueFor(partId)?.label,
    state: stateFor(partId),
    locked: answered,
    onToggle,
  })

  return (
    <article className={`overflow-hidden rounded-2xl border-2 bg-white shadow-soft ${accent.ring}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white ${accent.bar}`}>
            <ChannelIcon size={17} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-black uppercase tracking-wide text-slate-500">{CHANNEL_LABEL[message.channel]}</p>
            <p className="truncate text-[11px] text-slate-400">
              Caixa de entrada · mensagem {number} de {total}
            </p>
          </div>
        </div>
        <span className="chip border border-slate-200 bg-white text-slate-500">Mensagem fictícia</span>
      </div>

      <div className="space-y-2 p-3 sm:p-5">
        <Clickable {...part('sender')} className="p-2">
          <span className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-200 text-sm font-black text-slate-600">
              {initials(message.senderName)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-extrabold text-slate-900">{message.senderName}</span>
              <span className="block truncate font-mono text-[11px] text-slate-500 sm:text-xs">
                {message.senderAddress}
              </span>
            </span>
            <span className="shrink-0 text-[10px] font-semibold text-slate-400 sm:text-[11px]">{message.date}</span>
          </span>
        </Clickable>

        {message.subject ? (
          <Clickable {...part('subject')}>
            <span className="block text-base font-extrabold leading-snug text-slate-900 sm:text-lg">{message.subject}</span>
          </Clickable>
        ) : null}

        {message.greeting ? (
          <Clickable {...part('greeting')}>
            <span className="block text-sm text-slate-700">{message.greeting}</span>
          </Clickable>
        ) : null}

        {message.paragraphs.map((paragraph, index) => (
          <Clickable key={index} {...part(`p${index}`)}>
            <span className="block text-sm leading-relaxed text-slate-700">{paragraph}</span>
          </Clickable>
        ))}

        {message.link ? (
          <Clickable {...part('link')} className="mt-1">
            <span className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-3 py-2 text-sm font-bold text-white">
              <Link2 size={14} aria-hidden="true" />
              {message.link.text}
            </span>
            <span className="mt-1.5 block break-all rounded bg-slate-100 px-2 py-1 font-mono text-[11px] text-slate-600">
              {message.link.url}
            </span>
          </Clickable>
        ) : null}

        {message.attachment ? (
          <Clickable {...part('attachment')} className="mt-1">
            <span className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              <FileArchive size={20} className="shrink-0 text-amber-600" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-slate-800">{message.attachment.name}</span>
                <span className="block text-[11px] text-slate-500">{message.attachment.detail}</span>
              </span>
              <Paperclip size={14} className="ml-auto shrink-0 text-slate-400" aria-hidden="true" />
            </span>
          </Clickable>
        ) : null}

        <p className="mt-3 border-t border-slate-100 pt-2 text-xs text-slate-500">{message.signature}</p>
      </div>
    </article>
  )
}
