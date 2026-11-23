import { useState, useEffect, useCallback, useRef } from 'react';
import { CyberHUD } from './components/CyberHUD';
import { AudioVisualizer } from './components/AudioVisualizer';
import { CodeEditorArena } from './components/CodeEditorArena';
import { VictoryModal } from './components/VictoryModal';
import { LevelSelectorModal } from './components/LevelSelectorModal';
import { ChiptuneController } from './components/ChiptuneController';
import { GeometryDashBackground } from './components/GeometryDashBackground';
import { ComboEffectsOverlay } from './components/ComboEffectsOverlay';
import { INITIAL_LEVELS } from './data/levels';
import { Level, GameStats, Language } from './types';
import { synthEngine } from './audio/SynthEngine';
import { chiptunePlayer } from './audio/ChiptunePlayer';
import { speechAnnouncer } from './audio/SpeechAnnouncer';

export function App() {
  const [levels, setLevels] = useState<Level[]>(INITIAL_LEVELS);
  const [currentLanguage, setCurrentLanguage] = useState<Language>('python');
  const [currentLevelId, setCurrentLevelId] = useState<number>(1);
  const [userInput, setUserInput] = useState<string>('');
  const [hasGlitch, setHasGlitch] = useState<boolean>(false);
  const [isBeatBroken, setIsBeatBroken] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isLevelSelectorOpen, setIsLevelSelectorOpen] = useState<boolean>(false);
  const [isVictoryModalOpen, setIsVictoryModalOpen] = useState<boolean>(false);
  const [lastNote, setLastNote] = useState<{ note: string; label?: string } | null>(null);
  const victoryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [stats, setStats] = useState<GameStats>({
    score: 0,
    combo: 0,
    maxCombo: 0,
    keystrokes: 0,
    errors: 0,
    startTime: null,
    endTime: null,
    perfectStreak: true,
    stability: 100,
  });

  const currentLevel = levels.find((l) => l.id === currentLevelId) || levels[0];

  useEffect(() => {
    return chiptunePlayer.subscribeBeatStatus((isBroken) => {
      setIsBeatBroken(isBroken);
    });
  }, []);

  const resetLevel = useCallback(() => {
    if (victoryTimeoutRef.current) {
      clearTimeout(victoryTimeoutRef.current);
      victoryTimeoutRef.current = null;
    }
    setUserInput('');
    setHasGlitch(false);
    setIsVictoryModalOpen(false);
    setLastNote(null);
    chiptunePlayer.setCombo(0);
    chiptunePlayer.resumeBeat();
    setStats((prev) => ({
      ...prev,
      combo: 0,
      keystrokes: 0,
      errors: 0,
      startTime: null,
      endTime: null,
      stability: 100,
      perfectStreak: true,
    }));
  }, []);

  const handleSelectLevel = (levelId: number) => {
    const targetLevel = levels.find((l) => l.id === levelId);
    if (targetLevel) {
      setCurrentLanguage(targetLevel.language);
      setCurrentLevelId(levelId);
      resetLevel();
    }
  };

  const handleSelectLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    const firstLevelForLang = levels.find((l) => l.language === lang);
    if (firstLevelForLang) {
      setCurrentLevelId(firstLevelForLang.id);
      resetLevel();
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    synthEngine.setMuted(nextMuted);
    speechAnnouncer.setEnabled(!nextMuted);
  };

  const checkHasError = (input: string, target: string) => {
    for (let i = 0; i < input.length; i++) {
      if (input[i] !== target[i]) return true;
    }
    return false;
  };

  const handleKeyPress = (char: string) => {
    if (isVictoryModalOpen) return;

    const now = Date.now();
    let startTime = stats.startTime;
    if (!startTime) {
      startTime = now;
      synthEngine.init();
      if (!chiptunePlayer.getIsPlaying()) {
        chiptunePlayer.start();
      }
    }

    const targetCode = currentLevel.code;

    if (userInput.length >= targetCode.length && !checkHasError(userInput, targetCode)) {
      return;
    }

    if (checkHasError(userInput, targetCode)) {
      synthEngine.playGlitchDistortion();
      setHasGlitch(true);
      setTimeout(() => setHasGlitch(false), 200);
      return;
    }

    const currentIndex = userInput.length;
    const expectedChar = targetCode[currentIndex];

    if (char === expectedChar) {
      const newCombo = stats.combo + 1;
      chiptunePlayer.setCombo(newCombo);
      const multiplier = newCombo >= 20 ? 4 : newCombo >= 10 ? 2 : newCombo >= 5 ? 1.5 : 1;
      const scoreGain = Math.round(10 * multiplier);

      const playedNote = synthEngine.playSyncedKeySound(currentIndex, newCombo, char);
      setLastNote(playedNote);

      const nextInput = userInput + char;
      setUserInput(nextInput);

      setStats((prev) => ({
        ...prev,
        score: prev.score + scoreGain,
        combo: newCombo,
        maxCombo: Math.max(prev.maxCombo, newCombo),
        keystrokes: prev.keystrokes + 1,
        stability: Math.min(100, prev.stability + 2),
        startTime,
      }));

      if (nextInput === targetCode) {
        synthEngine.playVictoryFanfare();
        speechAnnouncer.announceVictory();
        setStats((prev) => ({
          ...prev,
          endTime: Date.now(),
        }));

        setLevels((prevLevels) =>
          prevLevels.map((lvl) =>
            lvl.id === currentLevelId + 1 ? { ...lvl, unlocked: true } : lvl
          )
        );

        if (victoryTimeoutRef.current) {
          clearTimeout(victoryTimeoutRef.current);
        }

        victoryTimeoutRef.current = setTimeout(() => {
          setIsVictoryModalOpen(true);
        }, 3500);
      }
    } else {
      synthEngine.playGlitchDistortion();
      speechAnnouncer.announceBeatBroken();
      chiptunePlayer.setCombo(0);
      setLastNote(null);
      setHasGlitch(true);
      setTimeout(() => setHasGlitch(false), 250);

      setUserInput(userInput + char);

      setStats((prev) => ({
        ...prev,
        combo: 0,
        errors: prev.errors + 1,
        keystrokes: prev.keystrokes + 1,
        perfectStreak: false,
        stability: Math.max(0, prev.stability - 15),
        startTime,
      }));
    }
  };

  const handleBackspace = () => {
    if (userInput.length > 0 && !isVictoryModalOpen) {
      const nextInput = userInput.slice(0, -1);
      setUserInput(nextInput);

      if (!checkHasError(nextInput, currentLevel.code)) {
        chiptunePlayer.resumeBeat();
      }
    }
  };

  const levelsInLanguage = levels.filter((l) => l.language === currentLanguage);
  const currentIdxInLang = levelsInLanguage.findIndex((l) => l.id === currentLevelId);
  const hasNextLevel = currentIdxInLang >= 0 && currentIdxInLang < levelsInLanguage.length - 1;

  const handleNextLevel = () => {
    if (victoryTimeoutRef.current) {
      clearTimeout(victoryTimeoutRef.current);
      victoryTimeoutRef.current = null;
    }
    if (hasNextLevel) {
      const nextLvl = levelsInLanguage[currentIdxInLang + 1];
      setCurrentLevelId(nextLvl.id);
      resetLevel();
    }
  };

  useEffect(() => {
    const handleFirstTouch = () => {
      synthEngine.init();
      window.removeEventListener('click', handleFirstTouch);
      window.removeEventListener('keydown', handleFirstTouch);
    };

    window.addEventListener('click', handleFirstTouch);
    window.addEventListener('keydown', handleFirstTouch);

    return () => {
      window.removeEventListener('click', handleFirstTouch);
      window.removeEventListener('keydown', handleFirstTouch);
    };
  }, []);

  const currentBpm = chiptunePlayer.getBpm();

  return (
    <div style={{ minHeight: '100vh', position: 'relative', padding: '16px 20px 40px' }}>
      <GeometryDashBackground
        bpm={currentBpm}
        combo={stats.combo}
        isBeatBroken={isBeatBroken}
        hasGlitch={hasGlitch}
      />

      {/* Ocultamos el banner de combo si se abre algún modal */}
      {!isLevelSelectorOpen && !isVictoryModalOpen && (
        <ComboEffectsOverlay combo={stats.combo} isBeatBroken={isBeatBroken} />
      )}

      <div className="scanlines-overlay" />
      <div className="cyber-vignette" />

      <div style={{ maxWidth: '960px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <CyberHUD
          currentLevel={currentLevel}
          stats={stats}
          isMuted={isMuted}
          isBeatBroken={isBeatBroken}
          currentLanguage={currentLanguage}
          onSelectLanguage={handleSelectLanguage}
          onToggleMute={handleToggleMute}
          onOpenLevelSelector={() => setIsLevelSelectorOpen(true)}
        />

        <ChiptuneController lastNote={lastNote} isBeatBroken={isBeatBroken} />

        <div style={{ marginBottom: '16px' }}>
          <AudioVisualizer combo={stats.combo} hasError={hasGlitch || isBeatBroken} />
        </div>

        <CodeEditorArena
          currentLevel={currentLevel}
          userInput={userInput}
          hasGlitch={hasGlitch}
          isBeatBroken={isBeatBroken}
          isCompleted={userInput === currentLevel.code}
          hasNextLevel={hasNextLevel}
          onKeyPress={handleKeyPress}
          onBackspace={handleBackspace}
          onResetLevel={resetLevel}
          onNextLevel={handleNextLevel}
          onOpenStats={() => {
            if (victoryTimeoutRef.current) {
              clearTimeout(victoryTimeoutRef.current);
              victoryTimeoutRef.current = null;
            }
            setIsVictoryModalOpen(true);
          }}
        />

        {isLevelSelectorOpen && (
          <LevelSelectorModal
            levels={levels}
            currentLevelId={currentLevelId}
            currentLanguage={currentLanguage}
            onSelectLanguage={handleSelectLanguage}
            onSelectLevel={handleSelectLevel}
            onClose={() => setIsLevelSelectorOpen(false)}
          />
        )}

        {isVictoryModalOpen && (
          <VictoryModal
            level={currentLevel}
            stats={stats}
            hasNextLevel={hasNextLevel}
            onNextLevel={handleNextLevel}
            onReplay={resetLevel}
            onClose={() => setIsVictoryModalOpen(false)}
          />
        )}
      </div>
    </div>
  );
}

export default App;