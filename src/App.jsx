import { useState, useEffect } from "react";
import { GREG_MAT_GROUPS, DAILY_SETS } from "./data/words";
import Dashboard from "./components/Dashboard";
import DayView from "./components/DayView";
import StudyPart from "./components/StudyPart";
import PartQuiz from "./components/PartQuiz";
import ReviewMode from "./components/ReviewMode";

const STORAGE_KEY = "gre_gregmat_v1";

function makeDefaultDayProgress() {
  const dp = {};
  GREG_MAT_GROUPS.forEach((g) => {
    dp[g.day] = {};
    g.parts.forEach((p) => {
      dp[g.day][p.part] = { studied: false, testDone: false, testScore: null };
    });
  });
  return dp;
}

function defaultProgress() {
  return {
    dayProgress: makeDefaultDayProgress(),
    masteredWords: [],
    difficultWords: [],
  };
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function mergeDeep(defaults, saved) {
  const result = { ...defaults };
  Object.keys(saved || {}).forEach((key) => {
    if (saved[key] && typeof saved[key] === "object" && !Array.isArray(saved[key])) {
      result[key] = { ...(result[key] || {}), ...saved[key] };
    } else {
      result[key] = saved[key];
    }
  });
  return result;
}

export default function App() {
  const [progress, setProgress] = useState(() => {
    const loaded = loadProgress();
    if (!loaded) return defaultProgress();
    const def = defaultProgress();
    return {
      ...def,
      ...loaded,
      dayProgress: mergeDeep(def.dayProgress, loaded.dayProgress),
    };
  });

  const [view, setView] = useState("dashboard");
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedPart, setSelectedPart] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  // --- Progress helpers ---

  const getPartProgress = (day, part) =>
    progress.dayProgress?.[day]?.[part] || { studied: false, testDone: false, testScore: null };

  const isPartLocked = (day, part) => {
    if (part === 1) return false;
    return !progress.dayProgress?.[day]?.[part - 1]?.testDone;
  };

  const isDayComplete = (day) => {
    const dp = progress.dayProgress?.[day];
    if (!dp) return false;
    return [1, 2, 3].every((p) => dp[p]?.testDone);
  };

  // --- State updaters ---

  const markStudied = (day, part) => {
    setProgress((prev) => ({
      ...prev,
      dayProgress: {
        ...prev.dayProgress,
        [day]: {
          ...prev.dayProgress[day],
          [part]: { ...prev.dayProgress[day][part], studied: true },
        },
      },
    }));
  };

  const saveTestScore = (day, part, score) => {
    setProgress((prev) => ({
      ...prev,
      dayProgress: {
        ...prev.dayProgress,
        [day]: {
          ...prev.dayProgress[day],
          [part]: { ...prev.dayProgress[day][part], testDone: true, testScore: score },
        },
      },
    }));
  };

  const resetDay = (day) => {
    const defaults = makeDefaultDayProgress();
    setProgress((prev) => ({
      ...prev,
      dayProgress: { ...prev.dayProgress, [day]: defaults[day] },
    }));
  };

  const resetAll = () => {
    setProgress(defaultProgress());
    setView("dashboard");
  };

  // --- Navigation ---

  const goToDashboard = () => setView("dashboard");
  const goToDay = (day) => { setSelectedDay(day); setView("day"); };
  const goToDayView = () => setView("day");
  const goToStudy = (day, part) => { setSelectedDay(day); setSelectedPart(part); setView("study"); };
  const goToQuiz = (day, part) => { setSelectedDay(day); setSelectedPart(part); setView("quiz"); };

  // --- Views ---

  if (view === "day" && selectedDay !== null) {
    const groupData = GREG_MAT_GROUPS.find((g) => g.day === selectedDay);
    return (
      <DayView
        groupData={groupData}
        getPartProgress={getPartProgress}
        isPartLocked={isPartLocked}
        isDayComplete={isDayComplete}
        onStudy={(part) => goToStudy(selectedDay, part)}
        onTest={(part) => goToQuiz(selectedDay, part)}
        onResetDay={() => {
          if (window.confirm(`Reset all progress for Day ${selectedDay}? This cannot be undone.`)) {
            resetDay(selectedDay);
          }
        }}
        onBack={goToDashboard}
      />
    );
  }

  if (view === "study" && selectedDay !== null && selectedPart !== null) {
    const groupData = GREG_MAT_GROUPS.find((g) => g.day === selectedDay);
    const partData = groupData.parts.find((p) => p.part === selectedPart);
    return (
      <StudyPart
        day={selectedDay}
        part={selectedPart}
        words={partData.words}
        onComplete={() => { markStudied(selectedDay, selectedPart); goToDayView(); }}
        onTakeTest={() => { markStudied(selectedDay, selectedPart); goToQuiz(selectedDay, selectedPart); }}
        onBack={goToDayView}
      />
    );
  }

  if (view === "quiz" && selectedDay !== null && selectedPart !== null) {
    const groupData = GREG_MAT_GROUPS.find((g) => g.day === selectedDay);
    const partData = groupData.parts.find((p) => p.part === selectedPart);
    const allGroupWords = groupData.parts.flatMap((p) => p.words);
    return (
      <PartQuiz
        day={selectedDay}
        part={selectedPart}
        words={partData.words}
        allGroupWords={allGroupWords}
        onComplete={(score) => { saveTestScore(selectedDay, selectedPart, score); goToDayView(); }}
        onBack={goToDayView}
      />
    );
  }

  if (view === "review") {
    return (
      <ReviewMode
        allDaySets={DAILY_SETS}
        progress={progress}
        onMarkMastered={(id) =>
          setProgress((prev) => ({
            ...prev,
            masteredWords: prev.masteredWords.includes(id)
              ? prev.masteredWords.filter((x) => x !== id)
              : [...prev.masteredWords, id],
            difficultWords: prev.difficultWords.filter((x) => x !== id),
          }))
        }
        onMarkDifficult={(id) =>
          setProgress((prev) => ({
            ...prev,
            difficultWords: prev.difficultWords.includes(id)
              ? prev.difficultWords.filter((x) => x !== id)
              : [...prev.difficultWords, id],
            masteredWords: prev.masteredWords.filter((x) => x !== id),
          }))
        }
        onBack={goToDashboard}
      />
    );
  }

  return (
    <Dashboard
      groups={GREG_MAT_GROUPS}
      progress={progress}
      isDayComplete={isDayComplete}
      isPartLocked={isPartLocked}
      getPartProgress={getPartProgress}
      onSelectDay={goToDay}
      onReset={() => {
        if (window.confirm("Reset all progress? This cannot be undone.")) {
          resetAll();
        }
      }}
    />
  );
}
