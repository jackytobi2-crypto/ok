import { McqOption, McqQuestion, OptionKey, TrueFalseQuestion } from '../data/questions';

export type AnswerKeySource = 'image' | 'textbook';

export interface ShuffledMcqQuestion extends McqQuestion {
  displayOptions: McqOption[];
  correctKey: OptionKey;
  /** Ánh xạ nhãn hiển thị (a,b,c,d) về nhãn gốc trên sách để đối chiếu nếu có xáo trộn đáp án. */
  displayToOriginal: Record<OptionKey, OptionKey>;
}

export interface QuizAttemptRecord {
  id: string;
  timestamp: string;
  chapter?: number;
  kind: 'mcq' | 'true_false';
  modeLabel: string;
  answerSource?: AnswerKeySource;
  score: number;
  total: number;
  score10: number;
  durationSec: number;
  bestStreak?: number;
}

export interface PhilosophyQuote {
  text: string;
  author: string;
  source: string;
}

export const PHILOSOPHY_QUOTES: PhilosophyQuote[] = [
  {
    text: 'Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới.',
    author: 'C. Mác',
    source: 'Luận cương về Phoiơbắc (1845)',
  },
  {
    text: 'Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại.',
    author: 'Ph. Ăngghen',
    source: 'Lút-vích Phoi-ơ-bắc và sự cáo chung của triết học cổ điển Đức',
  },
  {
    text: 'Không có lý luận cách mạng thì cũng không thể có phong trào cách mạng.',
    author: 'V. I. Lênin',
    source: 'Làm gì? (1902)',
  },
  {
    text: 'Triết học bắt nguồn từ sự ngạc nhiên và niềm khao khát hiểu biết chân lý của con người.',
    author: 'Arixtốt',
    source: 'Siêu hình học',
  },
  {
    text: 'Học đi đôi với hành; hiểu bản chất vấn đề luôn bền vững hơn nhiều so với học thuộc lòng máy móc.',
    author: 'Lời nhắn của giảng viên',
    source: 'Chúc em ôn tập thật vững vàng',
  },
];

const HISTORY_KEY = 'marx_lenin_quiz_history_v1';
const LETTERS: OptionKey[] = ['a', 'b', 'c', 'd'];

export function fisherYatesShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getEffectiveAnswerKey(
  q: McqQuestion,
  source: AnswerKeySource
): OptionKey {
  if (source === 'textbook' && q.textbookAnswer) {
    return q.textbookAnswer;
  }
  return q.imageAnswer;
}

export function buildShuffledMcqDeck(
  questions: McqQuestion[],
  options: {
    shuffleQuestions: boolean;
    shuffleOptions: boolean;
    answerSource: AnswerKeySource;
  }
): ShuffledMcqQuestion[] {
  const orderedQuestions = options.shuffleQuestions
    ? fisherYatesShuffle(questions)
    : [...questions];

  return orderedQuestions.map((q) => {
    const originalCorrectKey = getEffectiveAnswerKey(q, options.answerSource);
    const orderedOpts = options.shuffleOptions
      ? fisherYatesShuffle(q.options)
      : [...q.options];

    const displayToOriginal = {} as Record<OptionKey, OptionKey>;
    let correctKey: OptionKey = originalCorrectKey;

    const displayOptions: McqOption[] = orderedOpts.map((opt, idx) => {
      const displayKey = LETTERS[idx];
      displayToOriginal[displayKey] = opt.key;
      if (opt.key === originalCorrectKey) {
        correctKey = displayKey;
      }
      return {
        key: displayKey,
        text: opt.text,
      };
    });

    return {
      ...q,
      displayOptions,
      correctKey,
      displayToOriginal,
    };
  });
}

export function buildTrueFalseDeck(
  questions: TrueFalseQuestion[],
  shuffleQuestions: boolean
): TrueFalseQuestion[] {
  return shuffleQuestions ? fisherYatesShuffle(questions) : [...questions];
}

export function toTenPointScale(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100) / 10;
}

export function getGradeEvaluation(score10: number): {
  label: string;
  note: string;
  tone: 'excellent' | 'good' | 'fair' | 'retry';
} {
  if (score10 >= 9.0) {
    return {
      label: 'Xuất sắc',
      note: 'Kiến thức nền tảng về Triết học Mác – Lênin của em cực kỳ vững vàng. Thầy/cô rất tự hào về em!',
      tone: 'excellent',
    };
  }
  if (score10 >= 8.0) {
    return {
      label: 'Giỏi',
      note: 'Kết quả rất đáng khen! Em chỉ cần xem lại một vài chi tiết nhỏ là tự tin đạt điểm tối đa.',
      tone: 'good',
    };
  }
  if (score10 >= 6.5) {
    return {
      label: 'Khá',
      note: 'Em đã nắm được phần lớn kiến thức trọng tâm. Hãy làm lại các câu sai để ghi nhớ thật chắc nhé.',
      tone: 'fair',
    };
  }
  if (score10 >= 5.0) {
    return {
      label: 'Trung bình',
      note: 'Em đã vượt qua ngưỡng đạt, nhưng hãy dành thêm chút thời gian ôn kỹ lại phần vấn đề cơ bản và nguồn gốc ra đời nha.',
      tone: 'fair',
    };
  }
  return {
    label: 'Cần ôn thêm',
    note: 'Đừng lo lắng nhé! Triết học cần hiểu bản chất chứ không vội vàng. Em đọc kỹ phần giải thích và mẹo nhớ rồi xáo trộn làm lại lần nữa nha.',
    tone: 'retry',
  };
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function loadHistory(): QuizAttemptRecord[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistoryEntry(entry: QuizAttemptRecord): QuizAttemptRecord[] {
  const current = loadHistory();
  const next = [entry, ...current].slice(0, 30);
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues quietly
  }
  return next;
}

export function clearHistoryStorage(): void {
  try {
    window.localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore storage errors quietly
  }
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => undefined);
  }
  return sharedAudioCtx;
}

export type SoundEffectKind =
  | 'correct'
  | 'streak'
  | 'wrong'
  | 'click'
  | 'reveal'
  | 'flag'
  | 'shuffle'
  | 'finish'
  | 'finishHigh';

export function playFeedbackSound(
  kind: SoundEffectKind,
  streakCount = 1
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const tone = (
    freq: number,
    startOffset: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = 'sine',
    freqEnd?: number
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        freqEnd,
        now + startOffset + duration
      );
    }
    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.012);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + startOffset + duration
    );
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.03);
  };

  if (kind === 'click') {
    tone(620, 0, 0.045, 0.03, 'triangle', 480);
    return;
  }

  if (kind === 'flag') {
    tone(783.99, 0, 0.09, 0.035, 'sine'); // G5
    tone(1046.5, 0.055, 0.14, 0.035, 'sine'); // C6
    return;
  }

  if (kind === 'reveal') {
    // Gentle soft harp whisper when revealing a hidden answer
    tone(440, 0, 0.18, 0.03, 'sine');
    tone(554.37, 0.05, 0.2, 0.03, 'sine');
    tone(659.25, 0.1, 0.24, 0.025, 'sine');
    return;
  }

  if (kind === 'shuffle') {
    // Playful rapid card-riffle ticks
    [320, 410, 490, 580, 690, 820].forEach((freq, idx) => {
      tone(freq, idx * 0.032, 0.04, 0.026, 'triangle');
    });
    return;
  }

  if (kind === 'correct') {
    // Subtle pitch rise as the student builds a streak (capped politely)
    const semitones = Math.min(Math.max(0, streakCount - 1), 6);
    const mult = Math.pow(2, semitones / 12);
    tone(523.25 * mult, 0, 0.16, 0.06, 'triangle'); // C5 scaled
    tone(659.25 * mult, 0.07, 0.2, 0.065, 'triangle'); // E5 scaled
    tone(783.99 * mult, 0.14, 0.28, 0.055, 'sine'); // G5 scaled
    return;
  }

  if (kind === 'streak') {
    // Joyful bell flourish for streak milestones (3, 5, 10...)
    tone(523.25, 0, 0.16, 0.055, 'triangle'); // C5
    tone(659.25, 0.065, 0.16, 0.06, 'triangle'); // E5
    tone(783.99, 0.13, 0.18, 0.065, 'triangle'); // G5
    tone(1046.5, 0.2, 0.36, 0.07, 'sine'); // C6
    tone(1318.5, 0.27, 0.34, 0.035, 'sine'); // E6 shimmer
    return;
  }

  if (kind === 'wrong') {
    // Soft warm marimba-like descending tone (encouraging, never harsh)
    tone(277.18, 0, 0.15, 0.055, 'sine', 246.94); // C#4 -> B3
    tone(220.0, 0.1, 0.26, 0.06, 'triangle', 196.0); // A3 -> G3
    return;
  }

  if (kind === 'finishHigh') {
    // Celebratory university-bell fanfare for score >= 8.0
    tone(523.25, 0, 0.18, 0.06, 'triangle');
    tone(659.25, 0.09, 0.18, 0.06, 'triangle');
    tone(783.99, 0.18, 0.22, 0.065, 'triangle');
    tone(1046.5, 0.28, 0.48, 0.075, 'sine');
    tone(659.25, 0.28, 0.46, 0.035, 'triangle');
    tone(783.99, 0.28, 0.46, 0.035, 'triangle');
    return;
  }

  // Gentle encouraging finish cadence
  tone(392.0, 0, 0.18, 0.05, 'triangle'); // G4
  tone(493.88, 0.11, 0.2, 0.055, 'triangle'); // B4
  tone(587.33, 0.22, 0.32, 0.06, 'sine'); // D5
}
