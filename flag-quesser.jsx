import { useState, useEffect, useCallback, useMemo } from "react";

const COUNTRIES = [
  { code: "de", en: "Germany", de: "Deutschland" },
  { code: "at", en: "Austria", de: "Österreich" },
  { code: "ch", en: "Switzerland", de: "Schweiz" },
  { code: "fr", en: "France", de: "Frankreich" },
  { code: "it", en: "Italy", de: "Italien" },
  { code: "es", en: "Spain", de: "Spanien" },
  { code: "pt", en: "Portugal", de: "Portugal" },
  { code: "gb", en: "United Kingdom", de: "Vereinigtes Königreich" },
  { code: "ie", en: "Ireland", de: "Irland" },
  { code: "nl", en: "Netherlands", de: "Niederlande" },
  { code: "be", en: "Belgium", de: "Belgien" },
  { code: "lu", en: "Luxembourg", de: "Luxemburg" },
  { code: "dk", en: "Denmark", de: "Dänemark" },
  { code: "se", en: "Sweden", de: "Schweden" },
  { code: "no", en: "Norway", de: "Norwegen" },
  { code: "fi", en: "Finland", de: "Finnland" },
  { code: "is", en: "Iceland", de: "Island" },
  { code: "pl", en: "Poland", de: "Polen" },
  { code: "cz", en: "Czechia", de: "Tschechien" },
  { code: "sk", en: "Slovakia", de: "Slowakei" },
  { code: "hu", en: "Hungary", de: "Ungarn" },
  { code: "ro", en: "Romania", de: "Rumänien" },
  { code: "bg", en: "Bulgaria", de: "Bulgarien" },
  { code: "gr", en: "Greece", de: "Griechenland" },
  { code: "hr", en: "Croatia", de: "Kroatien" },
  { code: "rs", en: "Serbia", de: "Serbien" },
  { code: "ua", en: "Ukraine", de: "Ukraine" },
  { code: "tr", en: "Turkey", de: "Türkei" },
  { code: "ru", en: "Russia", de: "Russland" },
  { code: "us", en: "United States", de: "USA" },
  { code: "ca", en: "Canada", de: "Kanada" },
  { code: "mx", en: "Mexico", de: "Mexiko" },
  { code: "br", en: "Brazil", de: "Brasilien" },
  { code: "ar", en: "Argentina", de: "Argentinien" },
  { code: "cl", en: "Chile", de: "Chile" },
  { code: "co", en: "Colombia", de: "Kolumbien" },
  { code: "pe", en: "Peru", de: "Peru" },
  { code: "uy", en: "Uruguay", de: "Uruguay" },
  { code: "jp", en: "Japan", de: "Japan" },
  { code: "kr", en: "South Korea", de: "Südkorea" },
  { code: "cn", en: "China", de: "China" },
  { code: "in", en: "India", de: "Indien" },
  { code: "th", en: "Thailand", de: "Thailand" },
  { code: "vn", en: "Vietnam", de: "Vietnam" },
  { code: "id", en: "Indonesia", de: "Indonesien" },
  { code: "my", en: "Malaysia", de: "Malaysia" },
  { code: "ph", en: "Philippines", de: "Philippinen" },
  { code: "sa", en: "Saudi Arabia", de: "Saudi-Arabien" },
  { code: "ae", en: "United Arab Emirates", de: "Vereinigte Arabische Emirate" },
  { code: "il", en: "Israel", de: "Israel" },
  { code: "eg", en: "Egypt", de: "Ägypten" },
  { code: "ma", en: "Morocco", de: "Marokko" },
  { code: "ng", en: "Nigeria", de: "Nigeria" },
  { code: "za", en: "South Africa", de: "Südafrika" },
  { code: "ke", en: "Kenya", de: "Kenia" },
  { code: "gh", en: "Ghana", de: "Ghana" },
  { code: "sn", en: "Senegal", de: "Senegal" },
  { code: "au", en: "Australia", de: "Australien" },
  { code: "nz", en: "New Zealand", de: "Neuseeland" },
  { code: "ec", en: "Ecuador", de: "Ecuador" },
];

const STRINGS = {
  en: {
    title: "Flag Passport",
    poolCount: (n) => `${n} countries in the pool`,
    subtitle: "12 flags, four answers, one stamp per hit.",
    startButton: "START TRIP",
    round: "ROUND",
    points: "POINTS",
    flagAriaLabel: "Flag to guess",
    stamp: "VERIFIED",
    bestStreak: (n) => `Best streak: ${n}.`,
    again: "PLAY AGAIN",
    footer: "Flag images via flagcdn.com (Flagpedia.net)",
    grades: {
      worldCitizen: { label: "World Citizen", detail: "All stamps collected." },
      wellTraveled: { label: "Well-Traveled", detail: "Solid country knowledge." },
      borderCrosser: { label: "Border Crosser", detail: "The passport is filling up." },
      freshlyIssued: { label: "Freshly Issued", detail: "The first stamp counts the most." },
    },
  },
  de: {
    title: "Flaggenpass",
    poolCount: (n) => `${n} Länder im Pool`,
    subtitle: "12 Flaggen, vier Antworten, ein Stempel pro Treffer.",
    startButton: "REISE STARTEN",
    round: "RUNDE",
    points: "PUNKTE",
    flagAriaLabel: "Zu erratende Flagge",
    stamp: "GEPRÜFT",
    bestStreak: (n) => `Bester Streak: ${n}.`,
    again: "NOCHMAL",
    footer: "Flaggenbilder via flagcdn.com (Flagpedia.net)",
    grades: {
      worldCitizen: { label: "Weltbürger", detail: "Alle Stempel gesammelt." },
      wellTraveled: { label: "Vielgereist", detail: "Solide Länderkenntnis." },
      borderCrosser: { label: "Grenzgänger", detail: "Der Pass füllt sich." },
      freshlyIssued: { label: "Frisch ausgestellt", detail: "Der erste Stempel zählt am meisten." },
    },
  },
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildRound(pool) {
  const shuffled = shuffle(pool);
  const answer = shuffled[0];
  const distractors = shuffled.slice(1, 4);
  const options = shuffle([answer, ...distractors]);
  return { answer, options };
}

const TOTAL_ROUNDS = 12;

// --- Werbeplatz -------------------------------------------------------
// Platzhalter für Google AdSense. So aktivierst du ihn nach dem Export:
// 1. Im <head> deiner echten HTML-Seite einmalig einbinden:
//      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-DEINE-CLIENT-ID" crossorigin="anonymous"></script>
// 2. Unten "ca-pub-DEINE-CLIENT-ID" und "DEINE-SLOT-ID" ersetzen.
// 3. Direkt unter der <ins> Zeile: window.adsbygoogle = window.adsbygoogle || []; (window.adsbygoogle).push({});
//
// Jugendfreie / "lieb gemeinte" Werbung stellst du NICHT im Code ein,
// sondern in deinem Google AdSense-Konto:
//   AdSense → Blockierungssteuerung → "Allgemeine Kategorien" ausschließen
//   (z. B. Glücksspiel, Dating, Alkohol) und/oder "Nur Family-Safe"
//   aktivieren, sowie ggf. "Kindgerechte Behandlung" (Google Ad Manager /
//   AdSense for child-directed treatment), falls sich die Seite an Kinder
//   richtet. So bestimmst du zuverlässig, welche Anzeigen ausgeliefert werden.
function AdSlot() {
  return (
    <div
      className="mt-4 rounded-lg flex items-center justify-center fq-mono text-[10px] tracking-wide"
      style={{ background: "#e8ded0", border: "1px dashed #c9a961", color: "#a89a7d", minHeight: "90px" }}
    >
      {/* Ersetze diesen Block durch dein <ins class="adsbygoogle"> Tag */}
      <span>WERBEPLATZ · 320×90 · AdSense-Client hier einsetzen</span>
      {/*
      <ins className="adsbygoogle"
           style={{ display: "block", width: "320px", height: "90px" }}
           data-ad-client="ca-pub-DEINE-CLIENT-ID"
           data-ad-slot="DEINE-SLOT-ID"
           data-ad-format="auto"
           data-full-width-responsive="true"></ins>
      */}
    </div>
  );
}

function LanguageSelector({ lang, setLang }) {
  return (
    <div
      className="flex fq-mono text-[10px] tracking-wide rounded-full overflow-hidden"
      style={{ border: "1px solid #c9a961" }}
    >
      {["en", "de"].map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          className="px-2.5 py-1 transition-colors"
          style={{
            background: lang === code ? "#c9a961" : "transparent",
            color: lang === code ? "#1a2b3d" : "#c9a961",
          }}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function FlagQuiz() {
  const [lang, setLang] = useState("en");
  const [stage, setStage] = useState("start"); // start | playing | done
  const [roundIdx, setRoundIdx] = useState(0);
  const [round, setRound] = useState(null);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [history, setHistory] = useState([]);

  const t = STRINGS[lang];

  const startGame = useCallback(() => {
    setRoundIdx(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setHistory([]);
    setSelected(null);
    setRound(buildRound(COUNTRIES));
    setStage("playing");
  }, []);

  const nextRound = useCallback(() => {
    if (roundIdx + 1 >= TOTAL_ROUNDS) {
      setStage("done");
      return;
    }
    setRoundIdx((i) => i + 1);
    setSelected(null);
    setRound(buildRound(COUNTRIES));
  }, [roundIdx]);

  const answer = useCallback(
    (opt) => {
      if (selected) return;
      setSelected(opt);
      const correct = opt.code === round.answer.code;
      setHistory((h) => [...h, { ...round.answer, correct }]);
      if (correct) {
        setScore((s) => s + 1);
        setStreak((s) => {
          const ns = s + 1;
          setBestStreak((b) => Math.max(b, ns));
          return ns;
        });
      } else {
        setStreak(0);
      }
    },
    [selected, round]
  );

  useEffect(() => {
    if (!selected) return;
    const t = setTimeout(() => nextRound(), 1100);
    return () => clearTimeout(t);
  }, [selected, nextRound]);

  const progressPct = round ? Math.round((roundIdx / TOTAL_ROUNDS) * 100) : 0;

  const grade = useMemo(() => {
    const pct = score / TOTAL_ROUNDS;
    if (pct === 1) return t.grades.worldCitizen;
    if (pct >= 0.75) return t.grades.wellTraveled;
    if (pct >= 0.5) return t.grades.borderCrosser;
    return t.grades.freshlyIssued;
  }, [score, t]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center p-4 sm:p-6 sm:py-10" style={{ background: "#12202e" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/flag-icons/7.2.3/css/flag-icons.min.css');
        .fq-display { font-family: 'Fraunces', serif; }
        .fq-mono { font-family: 'IBM Plex Mono', monospace; }
        .fq-body { font-family: 'Inter', sans-serif; }
        @keyframes fq-stamp {
          0% { transform: scale(2.2) rotate(-14deg); opacity: 0; }
          60% { transform: scale(0.92) rotate(-14deg); opacity: 1; }
          100% { transform: scale(1) rotate(-14deg); opacity: 1; }
        }
        .fq-stamp-anim { animation: fq-stamp 0.4s ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .fq-stamp-anim { animation: none; }
        }
      `}</style>

      <div
        className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: "#f4edd9", border: "1px solid #c9a961" }}
      >
        {/* Header strip */}
        <div
          className="px-5 py-4 flex items-center justify-between"
          style={{ background: "#1a2b3d", borderBottom: "2px solid #c9a961" }}
        >
          <div className="flex items-center gap-2">
            <span className="fq-mono text-[10px] tracking-[0.2em]" style={{ color: "#c9a961" }}>
              N° 254-WORLD
            </span>
          </div>
          <h1 className="fq-display text-lg sm:text-xl" style={{ color: "#f4edd9" }}>
            {t.title}
          </h1>
          <LanguageSelector lang={lang} setLang={setLang} />
        </div>

        <div className="p-5 sm:p-6">
          {stage === "start" && (
            <div className="text-center py-4">
              <div
                className="mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center fq-display text-2xl"
                style={{ border: "2px solid #1a2b3d", color: "#1a2b3d" }}
              >
                🌍
              </div>
              <p className="fq-body text-sm mb-1" style={{ color: "#3b3226" }}>
                {t.poolCount(COUNTRIES.length)}
              </p>
              <p className="fq-body text-sm mb-6" style={{ color: "#6b5e4a" }}>
                {t.subtitle}
              </p>
              <button
                onClick={startGame}
                className="fq-mono text-sm tracking-wide px-6 py-3 rounded-full transition-transform active:scale-95"
                style={{ background: "#1a2b3d", color: "#f4edd9" }}
              >
                {t.startButton}
              </button>
            </div>
          )}

          {stage === "playing" && round && (
            <div>
              {/* progress */}
              <div className="flex items-center justify-between mb-1 fq-mono text-[11px]" style={{ color: "#6b5e4a" }}>
                <span>{t.round} {roundIdx + 1} / {TOTAL_ROUNDS}</span>
                <span>{t.points} {score}</span>
              </div>
              <div className="h-1.5 rounded-full mb-5" style={{ background: "#dcd1b3" }}>
                <div
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%`, background: "#c9a961" }}
                />
              </div>

              {/* flag card */}
              <div
                className="relative rounded-xl overflow-hidden mb-5 flex items-center justify-center"
                style={{ background: "#e8ded0", aspectRatio: "4 / 3", border: "1px solid #c9a961" }}
              >
                <span
                  className={`fi fi-${round.answer.code}`}
                  role="img"
                  aria-label={t.flagAriaLabel}
                  style={{
                    width: "60%",
                    paddingBottom: "36%",
                    display: "block",
                    borderRadius: "4px",
                    boxShadow: "0 6px 16px rgba(0,0,0,0.25)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                {streak >= 3 && (
                  <div
                    className="absolute top-2 right-2 fq-mono text-[10px] px-2 py-1 rounded-full"
                    style={{ background: "#1a2b3d", color: "#c9a961" }}
                  >
                    🔥 {streak}
                  </div>
                )}
              </div>

              {/* options */}
              <div className="grid grid-cols-1 gap-2.5">
                {round.options.map((opt) => {
                  const isSelected = selected && selected.code === opt.code;
                  const isCorrectAnswer = selected && opt.code === round.answer.code;
                  let bg = "#ffffff";
                  let border = "#d8cba8";
                  let color = "#2a2318";
                  if (selected) {
                    if (isCorrectAnswer) {
                      bg = "#dcead9";
                      border = "#5c8a5c";
                      color = "#2f4a2f";
                    } else if (isSelected) {
                      bg = "#f0dcdc";
                      border = "#b23a48";
                      color = "#7a2530";
                    }
                  }
                  return (
                    <button
                      key={opt.code}
                      onClick={() => answer(opt)}
                      disabled={!!selected}
                      className="fq-body text-sm text-left px-4 py-3 rounded-lg transition-colors"
                      style={{ background: bg, border: `1.5px solid ${border}`, color }}
                    >
                      {opt[lang]}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {stage === "done" && (
            <div className="text-center py-2">
              <div className="fq-stamp-anim inline-block mb-4">
                <div
                  className="w-24 h-24 rounded-full flex flex-col items-center justify-center"
                  style={{ border: "3px double #b23a48", color: "#b23a48", transform: "rotate(-8deg)" }}
                >
                  <span className="fq-mono text-[10px] tracking-widest">{t.stamp}</span>
                  <span className="fq-display text-2xl leading-none">{score}/{TOTAL_ROUNDS}</span>
                </div>
              </div>
              <h2 className="fq-display text-2xl mb-1" style={{ color: "#1a2b3d" }}>
                {grade.label}
              </h2>
              <p className="fq-body text-sm mb-5" style={{ color: "#6b5e4a" }}>
                {grade.detail} {t.bestStreak(bestStreak)}
              </p>

              <div className="text-left mb-6 max-h-40 overflow-y-auto rounded-lg" style={{ border: "1px solid #dcd1b3" }}>
                {history.map((h, i) => (
                  <div
                    key={i}
                    className="fq-mono text-xs px-3 py-2 flex items-center justify-between"
                    style={{
                      borderBottom: i < history.length - 1 ? "1px solid #ecE3cc" : "none",
                      color: h.correct ? "#2f6b2f" : "#a3333f",
                    }}
                  >
                    <span>{h[lang]}</span>
                    <span>{h.correct ? "✓" : "✗"}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={startGame}
                className="fq-mono text-sm tracking-wide px-6 py-3 rounded-full transition-transform active:scale-95"
                style={{ background: "#1a2b3d", color: "#f4edd9" }}
              >
                {t.again}
              </button>
            </div>
          )}
        </div>

        <div className="px-5 py-2.5 fq-mono text-[10px] text-center" style={{ background: "#1a2b3d", color: "#7a8a99" }}>
          {t.footer}
        </div>
      </div>

      <div className="w-full max-w-md">
        <AdSlot />
      </div>
    </div>
  );
}
