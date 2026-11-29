import { useEffect, useRef, useState } from 'react';
import { AppProvider } from '@shopify/polaris';
import esTranslations from '@shopify/polaris/locales/es.json';
import { TRACKS } from './data/studyData';
import {
  AudiosIllustration,
  SummariesIllustration,
  QuizIllustration,
  QuickReviewIllustration
} from './components/PolarisIllustrations';
import { AudioView } from './components/AudioView';
import { SummariesView } from './components/SummariesView';
import { QuizView } from './components/QuizView';
import { QuickReviewView } from './components/QuickReviewView';

type ViewName = 'home' | 'audios' | 'resumenes' | 'quiz' | 'repaso';

interface SavedAudioState {
  idx: number;
  done: Record<string, boolean>;
  times: Record<string, number>;
  speed: number;
}

export default function App() {
  const [view, setView] = useState<ViewName>('home');
  const [saved, setSaved] = useState<SavedAudioState>(() => {
    try {
      const raw = localStorage.getItem('sm_react_v1');
      if (raw) return JSON.parse(raw) as SavedAudioState;
    } catch {
      // ignore storage parse error
    }
    return { idx: 0, done: {}, times: {}, speed: 1 };
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [durations, setDurations] = useState<Record<string, number>>({});
  const [autoNext, setAutoNext] = useState(true);

  const persist = (next: SavedAudioState) => {
    setSaved(next);
    try {
      localStorage.setItem('sm_react_v1', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const navigate = (nextView: ViewName, push = true) => {
    setView(nextView);
    window.scrollTo({ top: 0 });
    if (push) window.history.pushState({ view: nextView }, '', `#${nextView}`);
  };

  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const target = (e.state as { view?: ViewName } | null)?.view || 'home';
      setView(target);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    TRACKS.forEach((t) => {
      const probe = new Audio();
      probe.preload = 'metadata';
      probe.src = t.file;
      probe.onloadedmetadata = () => {
        setDurations((prev) => ({ ...prev, [t.id]: probe.duration }));
      };
    });
  }, []);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const t = TRACKS[saved.idx] || TRACKS[0];
    el.src = t.file;
    el.playbackRate = saved.speed || 1;
    const resumeAt = saved.times[t.id] || 0;

    const onMeta = () => {
      setDuration(el.duration || 0);
      if (resumeAt > 0 && resumeAt < el.duration - 3) {
        el.currentTime = resumeAt;
        setCurrentTime(resumeAt);
      } else {
        setCurrentTime(0);
      }
    };
    el.addEventListener('loadedmetadata', onMeta, { once: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadTrack = (idx: number, shouldPlay: boolean) => {
    const el = audioRef.current;
    const t = TRACKS[idx];
    const nextState: SavedAudioState = { ...saved, idx };
    persist(nextState);
    if (!el) return;

    el.src = t.file;
    el.playbackRate = nextState.speed || 1;
    const resumeAt = nextState.times[t.id] || 0;

    const onMeta = () => {
      setDuration(el.duration || 0);
      if (resumeAt > 0 && resumeAt < el.duration - 3) {
        el.currentTime = resumeAt;
        setCurrentTime(resumeAt);
      } else {
        setCurrentTime(0);
      }
      if (shouldPlay) {
        void el.play().catch(() => {});
      }
    };
    el.addEventListener('loadedmetadata', onMeta, { once: true });
    if (shouldPlay) {
      void el.play().catch(() => {});
    }
  };

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) void el.play().catch(() => {});
    else el.pause();
  };

  const selectTrack = (idx: number) => {
    if (idx === saved.idx) togglePlay();
    else loadTrack(idx, true);
  };

  const skip = (sec: number) => {
    const el = audioRef.current;
    if (!el || !Number.isFinite(el.duration)) return;
    const next = Math.max(0, Math.min(el.duration, el.currentTime + sec));
    el.currentTime = next;
    setCurrentTime(next);
  };

  const seekPct = (pct: number) => {
    const el = audioRef.current;
    if (!el || !Number.isFinite(el.duration)) return;
    const target = (pct / 100) * el.duration;
    el.currentTime = target;
    setCurrentTime(target);
  };

  const changeSpeed = (s: number) => {
    if (audioRef.current) audioRef.current.playbackRate = s;
    persist({ ...saved, speed: s });
  };

  const activeTrack = TRACKS[saved.idx] || TRACKS[0];

  return (
    <AppProvider i18n={esTranslations}>
      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={() => {
          const el = audioRef.current;
          if (!el) return;
          setCurrentTime(el.currentTime);
          if (Math.floor(el.currentTime) % 3 === 0) {
            persist({
              ...saved,
              times: { ...saved.times, [activeTrack.id]: el.currentTime }
            });
          }
        }}
        onEnded={() => {
          const updated: SavedAudioState = {
            ...saved,
            done: { ...saved.done, [activeTrack.id]: true },
            times: { ...saved.times, [activeTrack.id]: 0 }
          };
          persist(updated);
          if (autoNext && saved.idx < TRACKS.length - 1) {
            loadTrack(saved.idx + 1, true);
          } else {
            setIsPlaying(false);
          }
        }}
      />

      {/* TopBar Negro Polaris */}
      <header className="sticky top-0 z-50 h-14 bg-[#1a1a1a] flex items-center justify-center px-4">
        <div className="w-full max-w-[460px] flex items-center justify-between gap-3">
          <span className="text-[15px] leading-5 font-semibold text-white truncate">
            Salud Mental · 2do Parcial
          </span>
          {(isPlaying || currentTime > 0) && (
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[8px] bg-[#303030] border border-white/15 text-[#e3e3e3] text-[11.5px] font-[550] max-w-[170px] shrink-0 cursor-pointer"
            >
              <span>{isPlaying ? '❚❚' : '▶'}</span>
              <span className="truncate">{activeTrack.title}</span>
            </button>
          )}
        </div>
      </header>

      <main className="w-full max-w-[460px] mx-auto px-4 pt-4 pb-9">
        {view === 'home' && (
          <div>
            <div className="pb-3.5">
              <h1 className="propiendo-page-title">Material de estudio</h1>
              <p className="propiendo-page-subtitle">Cuidados de Enfermería en Salud Mental · UPSO</p>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => navigate('audios')}
                className="propiendo-card border-0 w-full px-4 py-3.5 flex items-center gap-4 text-left cursor-pointer hover:bg-[#fafafa] active:bg-[#f5f5f5] transition-colors"
              >
                <AudiosIllustration />
                <div className="flex-1 min-w-0">
                  <h2 className="m-0 text-[14.5px] leading-5 font-semibold text-[#303030]">Audios</h2>
                  <p className="m-0 mt-0.5 text-[12px] leading-4 text-[#616161]">9 clases pausadas para escuchar</p>
                </div>
                <svg viewBox="0 0 20 20" className="w-4 h-4 fill-[#8a8a8a] shrink-0">
                  <path
                    fillRule="evenodd"
                    d="M7.72 14.53a.75.75 0 0 1 0-1.06l3.47-3.47-3.47-3.47a.75.75 0 0 1 1.06-1.06l4 4a.75.75 0 0 1 0 1.06l-4 4a.75.75 0 0 1-1.06 0Z"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => navigate('resumenes')}
                className="propiendo-card border-0 w-full px-4 py-3.5 flex items-center gap-4 text-left cursor-pointer hover:bg-[#fafafa] active:bg-[#f5f5f5] transition-colors"
              >
                <SummariesIllustration />
                <div className="flex-1 min-w-0">
                  <h2 className="m-0 text-[14.5px] leading-5 font-semibold text-[#303030]">Resúmenes</h2>
                  <p className="m-0 mt-0.5 text-[12px] leading-4 text-[#616161]">Los 8 temas claros y ordenados</p>
                </div>
                <svg viewBox="0 0 20 20" className="w-4 h-4 fill-[#8a8a8a] shrink-0">
                  <path
                    fillRule="evenodd"
                    d="M7.72 14.53a.75.75 0 0 1 0-1.06l3.47-3.47-3.47-3.47a.75.75 0 0 1 1.06-1.06l4 4a.75.75 0 0 1 0 1.06l-4 4a.75.75 0 0 1-1.06 0Z"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => navigate('quiz')}
                className="propiendo-card border-0 w-full px-4 py-3.5 flex items-center gap-4 text-left cursor-pointer hover:bg-[#fafafa] active:bg-[#f5f5f5] transition-colors"
              >
                <QuizIllustration />
                <div className="flex-1 min-w-0">
                  <h2 className="m-0 text-[14.5px] leading-5 font-semibold text-[#303030]">Multiple Choice</h2>
                  <p className="m-0 mt-0.5 text-[12px] leading-4 text-[#616161]">30 preguntas tipo parcial</p>
                </div>
                <svg viewBox="0 0 20 20" className="w-4 h-4 fill-[#8a8a8a] shrink-0">
                  <path
                    fillRule="evenodd"
                    d="M7.72 14.53a.75.75 0 0 1 0-1.06l3.47-3.47-3.47-3.47a.75.75 0 0 1 1.06-1.06l4 4a.75.75 0 0 1 0 1.06l-4 4a.75.75 0 0 1-1.06 0Z"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => navigate('repaso')}
                className="propiendo-card border-0 w-full px-4 py-3.5 flex items-center gap-4 text-left cursor-pointer hover:bg-[#fafafa] active:bg-[#f5f5f5] transition-colors"
              >
                <QuickReviewIllustration />
                <div className="flex-1 min-w-0">
                  <h2 className="m-0 text-[14.5px] leading-5 font-semibold text-[#303030]">Repaso rápido</h2>
                  <p className="m-0 mt-0.5 text-[12px] leading-4 text-[#616161]">Tarjetas de memoria y cifras clave</p>
                </div>
                <svg viewBox="0 0 20 20" className="w-4 h-4 fill-[#8a8a8a] shrink-0">
                  <path
                    fillRule="evenodd"
                    d="M7.72 14.53a.75.75 0 0 1 0-1.06l3.47-3.47-3.47-3.47a.75.75 0 0 1 1.06-1.06l4 4a.75.75 0 0 1 0 1.06l-4 4a.75.75 0 0 1-1.06 0Z"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}

        {view === 'audios' && (
          <AudioView
            onBack={() => navigate('home')}
            currentIdx={saved.idx}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            durations={durations}
            doneMap={saved.done}
            speed={saved.speed || 1}
            autoNext={autoNext}
            onSelectTrack={selectTrack}
            onTogglePlay={togglePlay}
            onSkip={skip}
            onPrev={() => loadTrack((saved.idx - 1 + TRACKS.length) % TRACKS.length, isPlaying)}
            onNext={() => loadTrack((saved.idx + 1) % TRACKS.length, isPlaying)}
            onSeek={seekPct}
            onChangeSpeed={changeSpeed}
            onToggleAutoNext={setAutoNext}
          />
        )}

        {view === 'resumenes' && <SummariesView onBack={() => navigate('home')} />}
        {view === 'quiz' && <QuizView onBack={() => navigate('home')} />}
        {view === 'repaso' && <QuickReviewView onBack={() => navigate('home')} />}
      </main>
    </AppProvider>
  );
}
