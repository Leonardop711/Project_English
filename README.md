# CodeRhythm // Rhythm-Driven Code Learning Engine

Interactive programming practice engine built with **React**, **Vite**, **CSS**, and a reactive synthesizer powered by the **Web Audio API**. Designed for music lovers learning to code, where typing cleanly drives the melody and rewards steady flow.

---

## Getting Started

1. Install dependencies:

npm install

2. Start the development server:

npm run dev

3. Open the local URL shown in the terminal (typically `http://localhost:3000` or `http://localhost:5173`) in your browser.

---

## How It Works

1. **Melodic Typing in Real Time**
   - Every accurate keystroke advances a melody synchronized to your rhythm.
   - The faster and more smoothly you type, the richer and brighter the sound becomes—filtering, harmonics, and octave energy respond to your pace.

2. **Tempo (BPM) & Backing Track / MP3**
   - Includes a clean default backing groove and support for uploading your own **MP3** track to practice alongside music you enjoy.
   - Adjusting the **BPM** dynamically reshapes the melodic feel and pitch response as you type.

3. **Sound Timbres (`NEO` & `ARCADE`)**
   - **NEO**: Warm modern synth tones with spatial reverb and harmonic shimmer.
   - **ARCADE**: Crisp retro 8-bit chiptune tones and classic console harmonics.

4. **Streaks & Rhythm Recovery**
   - Consecutive accurate keystrokes build your streak and score multiplier (`x1.5`, `x2`, `x4`).
   - Streak milestone banners appear briefly and dismiss automatically so they never get stuck or block menus.
   - If you hit a wrong character, the groove is interrupted with a glitch cue—press **Backspace** to fix the typo and jump back into the rhythm.

5. **Guided Code Challenges & Live Output**
   - Practice across languages (**Python**, **JavaScript**, and **C**) with clear explanations in English describing what each snippet does and how it works.
   - Completing a snippet runs a live terminal preview showing the expected output and key takeaways.

---

## Visuals & Audio Feedback

- **Live Audio Spectrum**: Real-time frequency and waveform visualizer in Canvas synced to audio output.
- **Reactive Backdrop**: Animated background and HUD indicators that respond to tempo, streak, and rhythm state.
- **Clean Learning Workspace**: Focused on code readability, clear explanations, and instant execution feedback.