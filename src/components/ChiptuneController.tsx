import React, { useState, useEffect } from 'react';
import { Play, Pause, Music2, Volume2, Upload, Zap, Gamepad2, Sliders } from 'lucide-react';
import { chiptunePlayer, SoundProfile } from '../audio/ChiptunePlayer';
import { synthEngine, SOUND_PROFILES } from '../audio/SynthEngine';

interface ChiptuneControllerProps {
  lastNote: { note: string; label?: string } | null;
  isBeatBroken: boolean;
}

export const ChiptuneController: React.FC<ChiptuneControllerProps> = ({
  lastNote,
  isBeatBroken,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(chiptunePlayer.getIsPlaying());
  const [bpm, setBpm] = useState<number>(chiptunePlayer.getBpm());
  const [volume, setVolume] = useState<number>(chiptunePlayer.getVolume());
  const [isCustomActive, setIsCustomActive] = useState<boolean>(chiptunePlayer.isCustomActive());
  const [customAudioName, setCustomAudioName] = useState<string | null>(
    chiptunePlayer.getCustomAudioName()
  );
  const [activeProfile, setActiveProfile] = useState<SoundProfile>(synthEngine.getSoundProfile());

  useEffect(() => {
    const syncState = () => {
      setIsPlaying(chiptunePlayer.getIsPlaying());
      setIsCustomActive(chiptunePlayer.isCustomActive());
      setCustomAudioName(chiptunePlayer.getCustomAudioName());
    };
    syncState();
    const interval = setInterval(syncState, 300);
    return () => clearInterval(interval);
  }, []);

  const handleTogglePlay = () => {
    synthEngine.init();
    const active = chiptunePlayer.togglePlay();
    setIsPlaying(active);
  };

  const handleBpmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextBpm = Number(e.target.value);
    setBpm(nextBpm);
    chiptunePlayer.setBpm(nextBpm);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const name = await chiptunePlayer.loadCustomAudio(file);
      setCustomAudioName(name);
      setIsCustomActive(true);
      setIsPlaying(true);
    } catch (err) {
      console.error('Failed to load audio track:', err);
    }
  };

  const handleUseDefaultTrack = () => {
    chiptunePlayer.useDefaultBeat();
    setIsCustomActive(false);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    chiptunePlayer.setVolume(val);
  };

  const handleSelectProfile = (profile: SoundProfile) => {
    setActiveProfile(profile);
    synthEngine.setSoundProfile(profile);
  };

  const getMelodyMoodLabel = (currentBpm: number) => {
    if (currentBpm >= 140) return 'Melody: Fast Trance';
    if (currentBpm >= 122) return 'Melody: Electro Groove';
    if (currentBpm >= 100) return 'Melody: Dynamic Synth';
    return 'Melody: Chill Groove';
  };

  return (
    <div
      className="neo-box"
      style={{
        padding: '14px 20px',
        marginBottom: '16px',
        background: 'rgba(8, 12, 22, 0.92)',
        border: isBeatBroken
          ? '1px solid rgba(255, 51, 102, 0.5)'
          : '1px solid rgba(0, 240, 255, 0.28)',
        transition: 'all 0.2s ease',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
        }}
      >
        {/* 1. Play / Pause + Default Track or Custom MP3 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={handleTogglePlay}
            style={{
              background: isPlaying ? 'rgba(0, 255, 163, 0.18)' : 'rgba(0, 240, 255, 0.15)',
              border: `1px solid ${isPlaying ? 'var(--neon-green)' : 'var(--neon-cyan)'}`,
              color: isPlaying ? 'var(--neon-green)' : 'var(--neon-cyan)',
              padding: '7px 14px',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.78rem',
              fontWeight: 700,
            }}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            {isPlaying ? 'PAUSE' : 'START GROOVE'}
          </button>

          {isCustomActive && (
            <button
              onClick={handleUseDefaultTrack}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: 'var(--text-secondary)',
                padding: '7px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontFamily: 'var(--font-hud)',
                fontSize: '0.7rem',
              }}
              title="Switch back to the default backing rhythm"
            >
              DEFAULT TRACK
            </button>
          )}

          <label
            style={{
              background: isCustomActive ? 'rgba(168, 85, 247, 0.22)' : 'rgba(255, 255, 255, 0.04)',
              border: isCustomActive
                ? '1px solid #a855f7'
                : '1px dashed rgba(255, 255, 255, 0.22)',
              color: isCustomActive ? '#d8b4fe' : 'var(--text-secondary)',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.72rem',
              padding: '7px 12px',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
            title="Upload your own MP3 track to code along to your favorite music"
          >
            <Upload size={13} />
            <span>
              {isCustomActive && customAudioName
                ? `MP3: ${customAudioName.slice(0, 16)}`
                : 'UPLOAD MP3'}
            </span>
            <input type="file" accept="audio/*" style={{ display: 'none' }} onChange={handleFileUpload} />
          </label>
        </div>

        {/* 2. Tempo / BPM Slider that dynamically shifts the melody */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(0, 0, 0, 0.35)',
            padding: '6px 12px',
            borderRadius: '6px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <Sliders size={14} color="var(--neon-cyan)" />
          <span
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: '0.74rem',
              color: 'var(--neon-cyan)',
              fontWeight: 700,
              minWidth: '64px',
            }}
          >
            {bpm} BPM
          </span>
          <input
            type="range"
            min={80}
            max={160}
            step={5}
            value={bpm}
            onChange={handleBpmChange}
            style={{ width: '90px', accentColor: 'var(--neon-cyan)', cursor: 'pointer' }}
            title="Adjust the tempo to dynamically reshape the melody as you type"
          />
          <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
            {getMelodyMoodLabel(bpm)}
          </span>
        </div>

        {/* 3. Timbre: NEO or ARCADE */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-hud)' }}>
            TIMBRE:
          </span>
          {SOUND_PROFILES.map((p) => {
            const isSelected = activeProfile === p.id;
            return (
              <button
                key={p.id}
                onClick={() => handleSelectProfile(p.id)}
                title={p.description}
                style={{
                  background: isSelected ? 'var(--neon-cyan)' : 'rgba(255, 255, 255, 0.05)',
                  color: isSelected ? '#05070d' : 'var(--text-primary)',
                  border: `1px solid ${isSelected ? 'var(--neon-cyan)' : 'rgba(255, 255, 255, 0.12)'}`,
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.72rem',
                  fontWeight: isSelected ? 800 : 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                {p.id === 'synthwave' ? <Zap size={13} /> : <Gamepad2 size={13} />}
                {p.name}
              </button>
            );
          })}
        </div>

        {/* 4. Active Note & Track Volume */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {lastNote && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                background: 'rgba(0, 240, 255, 0.12)',
                padding: '5px 10px',
                borderRadius: '6px',
                border: '1px solid rgba(0, 240, 255, 0.3)',
              }}
            >
              <Music2 size={13} color="var(--neon-cyan)" />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--neon-cyan)',
                  fontWeight: 700,
                }}
              >
                {lastNote.note}
              </span>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Volume2 size={14} color="var(--text-secondary)" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              style={{ width: '65px', accentColor: 'var(--neon-cyan)', cursor: 'pointer' }}
              title="Backing track volume"
            />
          </div>
        </div>
      </div>
    </div>
  );
};