import { type CSSProperties, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Compass,
  Heart,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  Send,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Ticket,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { applyNovvoTheme, NOVVO_THEME } from './theme';

type EventOption = {
  id: string;
  title: string;
  date: string;
  venue: string;
  people: number;
  color: string;
};

type Person = {
  id: string;
  name: string;
  age: number;
  role: string;
  bio: string;
  initials: string;
  location: string;
  timing: string;
  tags: string[];
  color: string;
  matched?: boolean;
};

const events: EventOption[] = [
  {
    id: 'sunrise',
    title: 'The Sunrise Series',
    date: 'Sáb., 22 de jun. · 7:30',
    venue: 'Crissy Field, San Francisco',
    people: 24,
    color: NOVVO_THEME.secondary,
  },
  {
    id: 'reset',
    title: 'Sunday Reset',
    date: 'Dom., 30 de jun. · 10:00',
    venue: 'The Midway, San Francisco',
    people: 42,
    color: NOVVO_THEME.primary,
  },
  {
    id: 'runclub',
    title: 'Golden Gate Run Club',
    date: 'Qui., 4 de jul. · 18:15',
    venue: 'Palisades, San Francisco',
    people: 31,
    color: NOVVO_THEME.secondary,
  },
];

const people: Person[] = [
  {
    id: 'maya',
    name: 'Maya',
    age: 29,
    role: 'Ceramista e pessoa da manhã',
    bio: 'Quase sempre atrás de uma luz bonita, cafés da manhã demorados e um pouco mais de equilíbrio.',
    initials: 'MC',
    location: 'Noe Valley · 3 km',
    timing: 'Chego às 7:10',
    tags: ['Pilates', 'Coffee walk', 'First timer'],
    color: NOVVO_THEME.secondary,
    matched: true,
  },
  {
    id: 'jonah',
    name: 'Jonah',
    age: 32,
    role: 'Designer de produto',
    bio: 'Criando coisas úteis, aprendendo a correr ladeira acima e colecionando padarias do bairro.',
    initials: 'JP',
    location: 'Mission · 5 km',
    timing: 'Chego às 7:05',
    tags: ['Ritmo de 5 km', 'Nerd de design', 'Novo em SF'],
    color: NOVVO_THEME.primary,
  },
  {
    id: 'rhea',
    name: 'Rhea',
    age: 27,
    role: 'Enfermeira e trilheira de fim de semana',
    bio: 'Aqui pelo movimento, pela vista e por pessoas que não se levam tão a sério.',
    initials: 'RL',
    location: 'Richmond · 6 km',
    timing: 'Chego às 7:20',
    tags: ['Corrida em trilha', 'Banhos de som', 'Matcha'],
    color: NOVVO_THEME.secondary,
  },
  {
    id: 'sam',
    name: 'Sam',
    age: 30,
    role: 'Fotógrafo freelancer',
    bio: 'Discretamente competitivo com nascer do sol, playlists e encontrar o melhor lugar da sala.',
    initials: 'SK',
    location: 'Bernal · 3 km',
    timing: 'Chego às 7:15',
    tags: ['Mobilidade', 'Câmera analógica', 'Troca de playlists'],
    color: NOVVO_THEME.muted,
  },
];

const seededMatches = [people[0], { ...people[2], matched: true }];
const queryClient = new QueryClient();

function Avatar({
  person,
  size = 'md',
  ring = false,
}: {
  person: Pick<Person, 'initials' | 'color' | 'name'>;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  ring?: boolean;
}) {
  const sizes = { sm: 'h-10 w-10 text-xs', md: 'h-14 w-14 text-sm', lg: 'h-20 w-20 text-lg', xl: 'h-28 w-28 text-2xl' };
  return (
    <div
      className={`${sizes[size]} ${ring ? 'ring-4 ring-[hsl(var(--card))] ring-offset-2 ring-offset-[hsl(var(--secondary))]' : ''} flex shrink-0 items-center justify-center rounded-full font-semibold text-[hsl(var(--primary))] shadow-sm`}
      style={{ backgroundColor: person.color }}
      aria-label={`${person.name} avatar`}
      data-testid={`avatar-${person.name.toLowerCase()}`}
    >
      {person.initials}
    </div>
  );
}

function LogoMark() {
  return (
    <div className="flex items-center gap-2" data-testid="brand-novvo">
      <div className="relative flex h-8 w-8 items-center justify-center rounded-[11px] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
        <span className="absolute h-3 w-3 rounded-full border-[2px] border-[hsl(var(--primary-foreground))]" />
        <span className="absolute h-[2px] w-5 rotate-45 bg-[hsl(var(--primary-foreground))]" />
      </div>
      <span className="font-display text-[22px] leading-none tracking-[-0.04em]">novvo</span>
    </div>
  );
}

function EventPicker({
  selected,
  onSelect,
  onClose,
}: {
  selected: EventOption;
  onSelect: (event: EventOption) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[hsl(var(--primary))]/30 p-0 backdrop-blur-[2px] sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-label="Escolher um evento">
      <div className="w-full max-w-lg rounded-t-[28px] bg-[hsl(var(--card))] p-6 shadow-2xl sm:rounded-[28px] sm:p-7">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">Seu ingresso</p>
            <h2 className="mt-2 font-display text-3xl tracking-[-0.04em]">Onde vamos nos encontrar?</h2>
          </div>
           <button onClick={onClose} className="rounded-full p-2 text-[hsl(var(--muted-foreground))] transition hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]" data-testid="button-close-event-picker" aria-label="Fechar seletor de evento">
            <X size={20} />
          </button>
        </div>
        <div className="space-y-3">
          {events.map((event) => {
            const active = event.id === selected.id;
            return (
              <button
                key={event.id}
                onClick={() => {
                  onSelect(event);
                  onClose();
                }}
                className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${active ? 'border-[hsl(var(--secondary))] bg-[hsl(var(--secondary))]/10' : 'border-[hsl(var(--border))] hover:border-[hsl(var(--secondary))]/60 hover:bg-[hsl(var(--muted))]/50'}`}
                data-testid={`button-select-event-${event.id}`}
              >
                <span className="h-12 w-2 shrink-0 rounded-full" style={{ backgroundColor: event.color }} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 font-semibold">
                    {event.title}
                    {active && <Check size={15} className="text-[hsl(var(--muted-foreground))]" />}
                  </span>
                  <span className="mt-1 block text-xs text-[hsl(var(--muted-foreground))]">{event.date}</span>
                  <span className="mt-1 block text-xs text-[hsl(var(--muted-foreground))]">{event.venue}</span>
                </span>
                <span className="hidden items-center gap-1 text-xs text-[hsl(var(--muted-foreground))] sm:flex"><Users size={14} /> {event.people}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-5 text-center text-xs text-[hsl(var(--muted-foreground))]">Só aparecem aqui pessoas com ingresso para o mesmo evento.</p>
      </div>
    </div>
  );
}

function EventPill({ event, onClick }: { event: EventOption; onClick: () => void }) {
  return (
    <button onClick={onClick} className="group flex max-w-full items-center gap-3 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]/80 px-3 py-2 text-left shadow-[var(--shadow-sm)] transition hover:-translate-y-0.5 hover:border-[hsl(var(--secondary))]/60" data-testid="button-change-event">
      <span className="h-9 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: event.color }} />
      <span className="min-w-0">
        <span className="block truncate text-xs font-semibold">{event.title}</span>
        <span className="block truncate text-[10px] text-[hsl(var(--muted-foreground))]">{event.date}</span>
      </span>
      <ChevronDown size={15} className="shrink-0 text-[hsl(var(--muted-foreground))] transition group-hover:translate-y-0.5" />
    </button>
  );
}

function EventDetails({ event, onBack, onJoin }: { event: EventOption; onBack: () => void; onJoin: () => void }) {
  return (
    <section className="mx-auto w-full max-w-2xl pb-28" data-testid="page-evento">
      <button onClick={onBack} className="mb-5 flex items-center gap-2 text-sm font-semibold text-[hsl(var(--muted-foreground))] transition hover:text-[hsl(var(--primary))]" data-testid="button-back-event">
        <ChevronRight size={17} className="rotate-180" /> Voltar para descobrir
      </button>
      <div className="overflow-hidden rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[var(--shadow-md)]">
        <div className="relative flex min-h-[260px] items-end overflow-hidden bg-[hsl(var(--primary))] p-6 text-[hsl(var(--primary-foreground))] sm:min-h-[330px]">
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border-[30px] border-[hsl(var(--secondary))]/40" />
          <div className="absolute -bottom-28 -left-10 h-72 w-72 rounded-full bg-[hsl(var(--secondary))]/25" />
          <div className="relative">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--secondary))]">Seu evento</p>
            <h1 className="mt-3 max-w-md font-display text-5xl leading-[0.95] tracking-[-0.06em] sm:text-6xl">{event.title}</h1>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3"><CalendarDays className="mt-0.5 text-[hsl(var(--primary))]" size={19} /><div><p className="text-xs text-[hsl(var(--muted-foreground))]">Data e hora</p><p className="mt-1 text-sm font-semibold">{event.date}</p></div></div>
            <div className="flex items-start gap-3"><MapPin className="mt-0.5 text-[hsl(var(--primary))]" size={19} /><div><p className="text-xs text-[hsl(var(--muted-foreground))]">Local</p><p className="mt-1 text-sm font-semibold">{event.venue}</p></div></div>
          </div>
          <div className="mt-7 rounded-2xl bg-[hsl(var(--primary))] p-5 text-[hsl(var(--primary-foreground))]">
            <div className="flex items-center justify-between gap-4"><div><p className="text-xs text-[hsl(var(--secondary))]">Confirmados</p><p className="mt-1 font-display text-3xl">{event.people} pessoas</p></div><Users size={28} className="text-[hsl(var(--secondary))]" /></div>
          </div>
          <p className="mt-7 text-sm leading-7 text-[hsl(var(--muted-foreground))]">Uma manhã para respirar, se movimentar e encontrar pessoas que também escolheram começar o dia com mais presença. Conheça sua turma antes de chegar e torne o primeiro oi mais fácil.</p>
          <div className="mt-7 flex items-end justify-between gap-5 border-t border-[hsl(var(--border))] pt-6"><div><p className="text-xs text-[hsl(var(--muted-foreground))]">Ingresso a partir de</p><p className="mt-1 font-display text-3xl text-[hsl(var(--primary))]">R$ 89</p></div><button onClick={onJoin} className="rounded-full bg-[hsl(var(--primary))] px-5 py-3.5 text-sm font-semibold text-[hsl(var(--primary-foreground))] transition hover:-translate-y-0.5" data-testid="button-guarantee-ticket">Garantir Ingresso</button></div>
        </div>
      </div>
    </section>
  );
}

function PersonVisual({ person }: { person: Person }) {
  return (
    <div
      className="card-photo relative flex min-h-[290px] flex-1 items-end overflow-hidden rounded-[22px] p-5 sm:min-h-[335px]"
      style={{ '--photo-bg': `linear-gradient(135deg, ${person.color} 0%, ${NOVVO_THEME.secondary} 48%, ${NOVVO_THEME.primary} 100%)` } as CSSProperties}
      data-testid={`visual-profile-${person.id}`}
    >
      <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[24px] border-[var(--novvo-surface)]/40" />
      <div className="absolute -bottom-20 -left-8 h-64 w-64 rounded-full bg-[hsl(var(--primary))]/10" />
      <div className="relative z-10 flex w-full items-end justify-between">
        <div className="flex items-center gap-3">
          <Avatar person={person} size="xl" ring />
          <div className="mb-1">
            <p className="font-display text-3xl leading-none tracking-[-0.05em] text-[hsl(var(--primary))]">{person.name}</p>
            <p className="mt-1 text-xs font-medium text-[hsl(var(--primary))]/70">{person.age} · {person.role}</p>
          </div>
        </div>
        <span className="rounded-full bg-[var(--novvo-surface)]/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[hsl(var(--primary))]/70">Com ingresso</span>
      </div>
    </div>
  );
}

function Discover({
  event,
  currentPerson,
  onEventClick,
  onPass,
  onLike,
  onFilters,
}: {
  event: EventOption;
  currentPerson: Person | undefined;
  onEventClick: () => void;
  onPass: () => void;
  onLike: () => void;
  onFilters: () => void;
}) {
  const [showDetails, setShowDetails] = useState(false);

  if (!currentPerson) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-[28px] bg-[hsl(var(--secondary))]/15 text-[hsl(var(--muted-foreground))]"><Check size={34} /></div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">Você viu todo mundo</p>
        <h1 className="mt-3 font-display text-4xl tracking-[-0.05em]">Tudo em dia por aqui.</h1>
        <p className="mt-3 max-w-sm text-sm leading-6 text-[hsl(var(--muted-foreground))]">Vamos deixar a porta aberta para novas pessoas com ingresso. Enquanto isso, confira seus matches e combine um plano.</p>
        <button onClick={onEventClick} className="mt-7 flex items-center gap-2 rounded-full bg-[hsl(var(--primary))] px-5 py-3 text-sm font-semibold text-[hsl(var(--primary-foreground))] transition hover:-translate-y-0.5" data-testid="button-switch-event-empty">Escolher outro evento <ArrowUpRight size={16} /></button>
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-2xl pb-28">
      <div className="mb-7 flex items-start justify-between gap-4 px-1">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">Pessoas no seu evento</p>
          <h1 className="mt-2 font-display text-[clamp(2.45rem,9vw,4.4rem)] leading-[0.93] tracking-[-0.06em]">Chegue<br /><span className="text-[hsl(var(--muted-foreground))]">acompanhado.</span></h1>
        </div>
        <button onClick={onFilters} className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] transition hover:border-[hsl(var(--secondary))] hover:text-[hsl(var(--muted-foreground))]" data-testid="button-open-filters" aria-label="Open discovery filters">
          <SlidersHorizontal size={17} />
        </button>
      </div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <EventPill event={event} onClick={onEventClick} />
        <span className="flex shrink-0 items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))]"><Users size={14} /> {event.people} confirmados</span>
      </div>
      <div className="relative overflow-hidden rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-2 shadow-[var(--shadow-md)]">
        <PersonVisual person={currentPerson} />
        <div className="px-3 pb-2 pt-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))]"><MapPin size={13} /> {currentPerson.location}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))]"><Clock3 size={13} /> {currentPerson.timing}</p>
            </div>
            <button onClick={() => setShowDetails((value) => !value)} className="flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold text-[hsl(var(--foreground))] transition hover:bg-[hsl(var(--muted))]" data-testid={`button-details-${currentPerson.id}`}>
              {showDetails ? 'Menos' : 'Mais'} <ChevronRight size={14} className={`transition ${showDetails ? 'rotate-90' : ''}`} />
            </button>
          </div>
          {showDetails && <p className="pop-in mt-4 max-w-md text-sm leading-6 text-[hsl(var(--muted-foreground))]">{currentPerson.bio}</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            {currentPerson.tags.map((tag) => <span key={tag} className="rounded-full bg-[hsl(var(--muted))] px-3 py-1.5 text-[11px] font-medium">{tag}</span>)}
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-center gap-3">
        <button onClick={onPass} className="flex h-14 w-14 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] shadow-[var(--shadow-sm)] transition hover:-translate-y-1 hover:border-[hsl(var(--secondary))] hover:text-[hsl(var(--muted-foreground))] active:scale-95" data-testid={`button-pass-${currentPerson.id}`} aria-label={`Pass on ${currentPerson.name}`}><X size={23} strokeWidth={2.5} /></button>
        <button onClick={onLike} className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-[var(--shadow-md)] transition hover:-translate-y-1 hover:rotate-3 active:scale-95" data-testid={`button-like-${currentPerson.id}`} aria-label={`Like ${currentPerson.name}`}><Heart size={29} fill="currentColor" strokeWidth={2} /></button>
        <button onClick={() => setShowDetails(true)} className="flex h-14 w-14 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] shadow-[var(--shadow-sm)] transition hover:-translate-y-1 hover:border-[hsl(var(--secondary))] hover:text-[hsl(var(--muted-foreground))] active:scale-95" data-testid={`button-view-${currentPerson.id}`} aria-label={`Ver mais sobre ${currentPerson.name}`}><ArrowUpRight size={22} /></button>
      </div>
      <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-[hsl(var(--muted-foreground))]">Um oi sem pressão, se fizer sentido</p>
    </section>
  );
}

function Matches({ matches, onChat }: { matches: Person[]; onChat: (person: Person) => void }) {
  return (
    <section className="mx-auto w-full max-w-2xl pb-28">
      <div className="mb-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">Sua turma</p>
        <h1 className="mt-2 font-display text-5xl tracking-[-0.06em]">Matches<span className="text-[hsl(var(--muted-foreground))]">.</span></h1>
        <p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">A parte boa antes do evento: um pouco menos de desconhecido.</p>
      </div>
      {matches.length === 0 ? (
        <div className="rounded-[26px] border border-dashed border-[hsl(var(--border))] bg-[hsl(var(--card))]/70 px-6 py-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[hsl(var(--secondary))]/20 text-[hsl(var(--muted-foreground))]"><Heart size={26} /></div>
          <h2 className="mt-5 font-display text-2xl">Seu primeiro oi está por aí.</h2>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[hsl(var(--muted-foreground))]">Continue descobrindo pessoas no seu evento. Os likes mútuos aparecem aqui.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {matches.map((person, index) => (
            <button key={person.id} onClick={() => onChat(person)} className="rise-in group flex w-full items-center gap-4 rounded-[22px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 text-left shadow-[var(--shadow-sm)] transition hover:-translate-y-0.5 hover:border-[hsl(var(--secondary))]/70 hover:shadow-[var(--shadow-md)]" style={{ animationDelay: `${index * 90}ms` }} data-testid={`button-open-match-${person.id}`}>
              <Avatar person={person} size="lg" />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 font-semibold">{person.name}, {person.age}<span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--secondary))]" /></span>
                <span className="mt-1 block truncate text-xs text-[hsl(var(--muted-foreground))]">{person.timing} · {person.tags[0]}</span>
                <span className="mt-2 block text-xs font-medium text-[hsl(var(--muted-foreground))]">Dizer oi</span>
              </span>
              <ChevronRight size={18} className="text-[hsl(var(--muted-foreground))] transition group-hover:translate-x-1" />
            </button>
          ))}
        </div>
      )}
      <div className="mt-8 rounded-[24px] bg-[hsl(var(--primary))] p-5 text-[hsl(var(--primary-foreground))]">
        <div className="flex items-start gap-4">
          <div className="mt-0.5 text-[hsl(var(--accent))]"><Sparkles size={21} /></div>
          <div>
            <p className="font-semibold">Deixe leve</p>
            <p className="mt-1 text-sm leading-6 text-[hsl(var(--primary-foreground))]/70">Você não precisa de uma abertura perfeita. Tente: “Quer encontrar o credenciamento comigo?”</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Chat({ person, messages, onSend, onBack }: { person: Person; messages: string[]; onSend: (message: string) => void; onBack: () => void }) {
  const [draft, setDraft] = useState('');
  const submit = () => {
    if (!draft.trim()) return;
    onSend(draft.trim());
    setDraft('');
  };
  return (
    <section className="mx-auto flex min-h-[calc(100dvh-150px)] w-full max-w-2xl flex-col pb-24">
      <div className="mb-6 flex items-center gap-3">
        <button onClick={onBack} className="flex h-9 w-9 items-center justify-center rounded-full border border-[hsl(var(--border))] transition hover:bg-[hsl(var(--muted))]" data-testid="button-back-matches" aria-label="Voltar para matches"><ChevronRight size={18} className="rotate-180" /></button>
        <Avatar person={person} size="sm" />
        <div className="min-w-0 flex-1"><p className="font-semibold">{person.name}</p><p className="text-xs text-[hsl(var(--muted-foreground))]">Match em {events[0].title}</p></div>
        <button className="flex h-9 w-9 items-center justify-center rounded-full text-[hsl(var(--muted-foreground))] transition hover:bg-[hsl(var(--muted))]" data-testid="button-chat-more" aria-label="Mais opções da conversa"><MoreHorizontal size={19} /></button>
      </div>
      <div className="mb-5 flex flex-1 flex-col justify-end gap-3">
        <div className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.14em] text-[hsl(var(--muted-foreground))]"><span className="h-px flex-1 bg-[hsl(var(--border))]" />Hoje<span className="h-px flex-1 bg-[hsl(var(--border))]" /></div>
        {messages.map((message, index) => (
          <div key={`${message}-${index}`} className={`rise-in flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}><div className={`max-w-[82%] rounded-[20px] px-4 py-3 text-sm leading-6 ${index % 2 === 0 ? 'rounded-bl-md bg-[hsl(var(--muted))]' : 'rounded-br-md bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]'}`} data-testid={`message-chat-${index}`}>{message}</div></div>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-1.5 pl-4 shadow-[var(--shadow-sm)]">
        <input value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') submit(); }} placeholder="Escreva um oi sem pressão..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[hsl(var(--muted-foreground))]" data-testid="input-chat-message" />
        <button onClick={submit} className="flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] transition hover:scale-105 disabled:opacity-40" disabled={!draft.trim()} data-testid="button-send-message" aria-label="Enviar mensagem"><Send size={16} /></button>
      </div>
    </section>
  );
}

function Profile() {
  const [available, setAvailable] = useState(true);
  const [quiet, setQuiet] = useState(false);
  const [notice, setNotice] = useState('');
  const notify = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2600);
  };
  return (
    <section className="mx-auto w-full max-w-2xl pb-28">
      <div className="mb-8 flex items-start justify-between">
        <div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">Sua presença</p><h1 className="mt-2 font-display text-5xl tracking-[-0.06em]">Perfil<span className="text-[hsl(var(--muted-foreground))]">.</span></h1></div>
        <button onClick={() => notify('A edição do perfil está pronta para o seu próximo evento.') } className="flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] transition hover:bg-[hsl(var(--muted))]" data-testid="button-edit-profile" aria-label="Editar perfil"><Pencil size={16} /></button>
      </div>
      <div className="overflow-hidden rounded-[27px] bg-[hsl(var(--secondary))] p-5 text-[hsl(var(--secondary-foreground))] shadow-[var(--shadow-md)]">
        <div className="flex items-center gap-4"><Avatar person={{ name: 'Você', initials: 'AR', color: NOVVO_THEME.secondary }} size="xl" /><div><p className="font-display text-3xl tracking-[-0.05em]">Alex Rivera</p><p className="mt-1 text-sm opacity-75">Curioso, ativo e quase sempre cedo</p></div></div>
        <div className="mt-6 flex flex-wrap gap-2"><span className="rounded-full bg-[var(--novvo-surface)]/80 px-3 py-1.5 text-xs text-[hsl(var(--primary))]">Yoga</span><span className="rounded-full bg-[var(--novvo-surface)]/80 px-3 py-1.5 text-xs text-[hsl(var(--primary))]">Caminhadas longas</span><span className="rounded-full bg-[var(--novvo-surface)]/80 px-3 py-1.5 text-xs text-[hsl(var(--primary))]">Boas playlists</span></div>
      </div>
      <div className="mt-8">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[hsl(var(--muted-foreground))]">Configurações</p>
        <div className="overflow-hidden rounded-[22px] border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          <SettingRow icon={<Ticket size={18} />} title="Meus ingressos" detail="3 eventos ativos" action={<ChevronRight size={17} />} onClick={() => notify('Seus três ingressos de demonstração estão ativos.')} testId="button-event-passes" />
          <SettingRow icon={<ShieldCheck size={18} />} title="Disponível para conhecer" detail={available ? 'Pessoas podem encontrar você' : 'Você está fazendo uma pausa'} action={<Toggle on={available} onClick={() => setAvailable((value) => !value)} testId="button-toggle-available" />} testId="row-availability" />
          <SettingRow icon={<Bell size={18} />} title="Horário silencioso" detail={quiet ? 'Notificações pausadas' : 'Notificações ativas'} action={<Toggle on={quiet} onClick={() => setQuiet((value) => !value)} testId="button-toggle-quiet-hours" />} testId="row-quiet-hours" />
          <SettingRow icon={<Settings2 size={18} />} title="Preferências" detail="Descoberta e privacidade" action={<ChevronRight size={17} />} onClick={() => notify('Preferências de descoberta definidas para matches por contexto.')} testId="button-preferences" last />
        </div>
      </div>
      <button onClick={() => notify('Você já está visualizando Alex.') } className="mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-[hsl(var(--muted-foreground))] transition hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]" data-testid="button-sign-out"><UserRound size={16} /> Visualizar como Alex</button>
      {notice && <div className="pop-in fixed bottom-24 left-1/2 z-40 -translate-x-1/2 rounded-full bg-[hsl(var(--primary))] px-4 py-2.5 text-xs font-semibold text-[hsl(var(--primary-foreground))] shadow-[var(--shadow-md)]" data-testid="status-profile-notice">{notice}</div>}
    </section>
  );
}

function Toggle({ on, onClick, testId }: { on: boolean; onClick: () => void; testId: string }) {
  return <button onClick={onClick} className={`relative h-7 w-12 rounded-full p-1 transition ${on ? 'bg-[hsl(var(--secondary))]' : 'bg-[hsl(var(--muted))]'}`} data-testid={testId} aria-pressed={on}><span className={`block h-5 w-5 rounded-full bg-[hsl(var(--card))] shadow-sm transition-transform ${on ? 'translate-x-5' : ''}`} /></button>;
}

function SettingRow({ icon, title, detail, action, onClick, testId, last = false }: { icon: ReactNode; title: string; detail: string; action: ReactNode; onClick?: () => void; testId: string; last?: boolean }) {
  return <div onClick={onClick} className={`flex w-full items-center gap-3 px-4 py-4 text-left transition hover:bg-[hsl(var(--muted))]/50 ${onClick ? 'cursor-pointer' : ''} ${!last ? 'border-b border-[hsl(var(--border))]' : ''}`} data-testid={testId}><span className="text-[hsl(var(--muted-foreground))]">{icon}</span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{title}</span><span className="mt-0.5 block text-xs text-[hsl(var(--muted-foreground))]">{detail}</span></span>{action}</div>;
}

function MatchModal({ person, onClose, onChat }: { person: Person; onClose: () => void; onChat: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[hsl(var(--primary))]/35 p-0 backdrop-blur-[2px] sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-label="Novo match">
      <div className="pop-in w-full max-w-sm overflow-hidden rounded-t-[30px] bg-[hsl(var(--card))] text-center shadow-2xl sm:rounded-[30px]">
        <div className="relative overflow-hidden bg-[hsl(var(--secondary))] px-6 pb-7 pt-9 text-[hsl(var(--secondary-foreground))]">
          <div className="absolute -left-8 -top-12 h-40 w-40 rounded-full border-[22px] border-[var(--novvo-surface)]/30" />
          <Sparkles className="relative mx-auto mb-4 text-[hsl(var(--accent))]" size={25} />
          <p className="relative font-mono text-[10px] uppercase tracking-[0.2em] opacity-75">Deu match</p>
          <h2 className="relative mt-2 font-display text-4xl tracking-[-0.06em]">Boa energia, {person.name}.</h2>
          <div className="relative mt-6 flex justify-center"><Avatar person={person} size="xl" ring /></div>
        </div>
        <div className="p-6"><p className="text-sm leading-6 text-[hsl(var(--muted-foreground))]">Vocês dois querem deixar o primeiro oi em {events[0].title.toLowerCase()} um pouco mais fácil.</p><button onClick={onChat} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[hsl(var(--primary))] px-4 py-3.5 text-sm font-semibold text-[hsl(var(--primary-foreground))] transition hover:-translate-y-0.5" data-testid="button-say-hi"><MessageCircle size={17} /> Dizer oi para {person.name}</button><button onClick={onClose} className="mt-2 w-full rounded-full px-4 py-3 text-sm font-semibold text-[hsl(var(--muted-foreground))] transition hover:bg-[hsl(var(--muted))]" data-testid="button-keep-discovering">Continuar descobrindo</button></div>
      </div>
    </div>
  );
}

function Sidebar({ page, onNavigate }: { page: string; onNavigate: (page: string) => void }) {
  const items = [{ id: 'event', label: 'Evento', icon: <CalendarDays size={19} /> }, { id: 'feed', label: 'Feed', icon: <Compass size={19} /> }, { id: 'matches', label: 'Matches', icon: <Heart size={19} /> }];
  return <aside className="hidden w-[220px] shrink-0 flex-col border-r border-[hsl(var(--border))] bg-[hsl(var(--card))]/65 p-6 md:flex"><LogoMark /><div className="mt-14 flex flex-col gap-2">{items.map((item) => <button key={item.id} onClick={() => onNavigate(item.id)} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${page === item.id ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]'}`} data-testid={`nav-${item.id}`}>{item.icon}{item.label}{item.id === 'matches' && <span className="ml-auto rounded-full bg-[hsl(var(--secondary))] px-2 py-0.5 text-[10px] text-[hsl(var(--secondary-foreground))]">2</span>}</button>)}</div><div className="mt-auto rounded-2xl bg-[hsl(var(--muted))] p-4"><p className="font-display text-lg leading-tight">Mesmo lugar.<br />Menos estranho.</p><p className="mt-2 text-[11px] leading-5 text-[hsl(var(--muted-foreground))]">Novvo é para o oi antes do oi.</p></div></aside>;
}

function BottomNav({ page, onNavigate }: { page: string; onNavigate: (page: string) => void }) {
  const items = [{ id: 'event', label: 'Evento', icon: <CalendarDays size={20} /> }, { id: 'feed', label: 'Feed', icon: <Compass size={20} /> }, { id: 'matches', label: 'Matches', icon: <Heart size={20} /> }];
  return <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-[hsl(var(--border))] bg-[hsl(var(--card))]/95 px-5 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:hidden"><div className="mx-auto flex max-w-md items-center justify-around">{items.map((item) => <button key={item.id} onClick={() => onNavigate(item.id)} className={`flex min-w-[72px] flex-col items-center gap-1 rounded-xl px-3 py-2 text-[10px] font-semibold transition ${page === item.id ? 'text-[hsl(var(--muted-foreground))]' : 'text-[hsl(var(--muted-foreground))]'}`} data-testid={`mobile-nav-${item.id}`}>{item.icon}{item.label}{item.id === 'matches' && <span className="absolute ml-9 mt-[-17px] rounded-full bg-[hsl(var(--secondary))] px-1.5 text-[9px] text-[hsl(var(--secondary-foreground))]">2</span>}</button>)}</div></nav>;
}

function Home() {
  const [location, setLocation] = useLocation();
  const routePage = location === '/evento' ? 'event' : location === '/matches' ? 'matches' : 'feed';
  const [page, setPage] = useState(routePage);
  const [event, setEvent] = useState(events[0]);
  const [eventPickerOpen, setEventPickerOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [personIndex, setPersonIndex] = useState(0);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [matches, setMatches] = useState<Person[]>(seededMatches);
  const [matchPerson, setMatchPerson] = useState<Person | null>(null);
  const [chatPerson, setChatPerson] = useState<Person | null>(null);
  const [messages, setMessages] = useState<Record<string, string[]>>({ maya: ['Oi, Alex — parece que temos a mesma ideia de diversão bem cedinho.', 'Quer encontrar o credenciamento comigo?'], rhea: ['Oi, Alex! Vou ficar de olho nas bandeiras azul-claras.'] });
  const [nearbyOnly, setNearbyOnly] = useState(true);
  const currentPerson = people[personIndex];
  const activePage = chatPerson ? 'chat' : page;
  const pageTitle = useMemo(() => activePage === 'event' ? 'Evento' : activePage === 'feed' ? 'Feed' : activePage === 'matches' ? 'Matches' : activePage === 'profile' ? 'Perfil' : 'Conversa', [activePage]);

  useEffect(() => {
    setPage(routePage);
    applyNovvoTheme();
  }, [routePage]);

  const advance = () => setPersonIndex((index) => (index + 1) % people.length);
  const pass = () => advance();
  const like = () => {
    if (!currentPerson) return;
    setLikedIds((ids) => ids.includes(currentPerson.id) ? ids : [...ids, currentPerson.id]);
    if (currentPerson.id === 'maya') {
      if (!matches.some((person) => person.id === 'maya')) setMatches((items) => [currentPerson, ...items]);
      setMatchPerson(currentPerson);
    }
    advance();
  };
  const openChat = (person: Person) => {
    setMatchPerson(null);
    setChatPerson(person);
  };
  const sendMessage = (message: string) => {
    if (!chatPerson) return;
    setMessages((all) => ({ ...all, [chatPerson.id]: [...(all[chatPerson.id] ?? []), message] }));
  };
  const navigate = (nextPage: string) => {
    setChatPerson(null);
    setPage(nextPage);
    const paths: Record<string, string> = { event: '/evento', feed: '/feed', discover: '/feed', matches: '/matches', profile: '/feed' };
    setLocation(paths[nextPage] ?? '/feed');
  };

  return (
    <div className="grain app-shell min-h-[100dvh]">
      <div className="mx-auto flex min-h-[100dvh] max-w-[1440px]">
        <Sidebar page={page} onNavigate={navigate} />
        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[hsl(var(--border))]/70 bg-[hsl(var(--background))]/85 px-5 py-4 backdrop-blur-md sm:px-8 md:px-12">
            <div className="md:hidden"><LogoMark /></div>
            <div className="hidden text-xs font-semibold text-[hsl(var(--muted-foreground))] md:block" data-testid="text-current-page">{pageTitle}</div>
            {activePage === 'feed' && <div className="md:hidden"><EventPill event={event} onClick={() => setEventPickerOpen(true)} /></div>}
            <div className="ml-auto flex items-center gap-2">
              <button onClick={() => alert('Você está em dia por aqui.')} className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] transition hover:text-[hsl(var(--foreground))]" data-testid="button-notifications" aria-label="Notificações"><Bell size={16} /><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[hsl(var(--secondary))]" /></button>
              <button onClick={() => navigate('event')} className="hidden items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] py-1 pl-1 pr-3 text-xs font-semibold transition hover:border-[hsl(var(--secondary))] sm:flex" data-testid="button-header-profile"><Avatar person={{ name: 'Alex', initials: 'AR', color: NOVVO_THEME.secondary }} size="sm" /> Alex</button>
            </div>
          </header>
          <div className="px-5 py-8 sm:px-8 md:px-12 md:py-12">
            {activePage === 'event' && <EventDetails event={event} onBack={() => navigate('feed')} onJoin={() => navigate('feed')} />}
            {activePage === 'feed' && <Discover event={event} currentPerson={currentPerson} onEventClick={() => setEventPickerOpen(true)} onPass={pass} onLike={like} onFilters={() => setFilterOpen(true)} />}
            {activePage === 'matches' && <Matches matches={matches} onChat={setChatPerson} />}
            {activePage === 'profile' && <Profile />}
            {activePage === 'chat' && chatPerson && <Chat person={chatPerson} messages={messages[chatPerson.id] ?? []} onSend={sendMessage} onBack={() => setChatPerson(null)} />}
          </div>
        </main>
      </div>
      <BottomNav page={page} onNavigate={navigate} />
      {eventPickerOpen && <EventPicker selected={event} onSelect={(next) => { setEvent(next); setPersonIndex(0); }} onClose={() => setEventPickerOpen(false)} />}
      {matchPerson && <MatchModal person={matchPerson} onClose={() => setMatchPerson(null)} onChat={() => openChat(matchPerson)} />}
      {filterOpen && <div className="fixed inset-0 z-40 flex items-end justify-center bg-[hsl(var(--primary))]/20 p-0 backdrop-blur-[2px] sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-label="Preferências de descoberta"><div className="w-full max-w-md rounded-t-[28px] bg-[hsl(var(--card))] p-6 shadow-2xl sm:rounded-[28px]"><div className="flex items-center justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">Preferências de descoberta</p><h2 className="mt-2 font-display text-3xl">Vamos com calma.</h2></div><button onClick={() => setFilterOpen(false)} className="rounded-full p-2 transition hover:bg-[hsl(var(--muted))]" data-testid="button-close-filters" aria-label="Fechar preferências"><X size={20} /></button></div><div className="mt-6 space-y-3"><div className="rounded-2xl bg-[hsl(var(--muted))] p-4"><p className="text-sm font-semibold">Só pessoas em {event.title}</p><p className="mt-1 text-xs leading-5 text-[hsl(var(--muted-foreground))]">Primeiro o contexto. Sem matches amplos, sem feed infinito.</p></div><div className="flex items-center justify-between rounded-2xl border border-[hsl(var(--border))] p-4"><div><p className="text-sm font-semibold">Mostrar quem chega por perto</p><p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">Pessoas em um raio de 8 km</p></div><Toggle on={nearbyOnly} onClick={() => setNearbyOnly((value) => !value)} testId="button-toggle-nearby" /></div></div><button onClick={() => setFilterOpen(false)} className="mt-6 w-full rounded-full bg-[hsl(var(--primary))] py-3.5 text-sm font-semibold text-[hsl(var(--primary-foreground))] transition hover:-translate-y-0.5" data-testid="button-apply-filters">Pronto</button></div></div>}
      {location !== '/' && null}
    </div>
  );
}

function Router() {
  return <ErrorBoundary resetKey={useLocation()[0]}><Switch><Route path="/" component={Home} /><Route path="/evento" component={Home} /><Route path="/feed" component={Home} /><Route path="/matches" component={Home} /><Route component={NotFound} /></Switch></ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;