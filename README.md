# QuietCue

> **Communication, at your pace.**

QuietCue is a private, accessibility-first communication companion for moments when finding words takes more energy than a person has available. It turns a chosen setting and communication capacity into a calm board of concise, ready-to-use phrase cards. Each cue can be spoken aloud with the browser's built-in speech feature, saved locally, or replaced with a personal phrase.

Built for **Dev Winter of Creativity** under **Social Impact & Public Innovation / Accessibility**.

## Why QuietCue

Many communication tools assume that a person can explain their needs quickly, verbally, and under pressure. That is not always true. Someone might be navigating speech fatigue, social anxiety, sensory overload, language barriers, a high-stakes appointment, or simply a day with limited capacity.

QuietCue offers a small bridge in those moments. It helps a person communicate a need such as “Please give me a little time” without asking them to find the perfect wording while already overwhelmed.

QuietCue does not diagnose, monitor, or make health claims. It is a self-advocacy and communication-support prototype.

## Features

- **Situation-aware cue boards** for a classroom, appointment or service, work meeting, social space, or public place.
- **Communication-capacity check-in** that makes the phrase board shorter or more expressive for very low, steady, or ready capacity.
- **One-tap speech** through the browser's Web Speech API.
- **Personal cue builder** for phrases in the user's own language and voice.
- **Local saved library** for phrases the user wants available later.
- **Accessibility settings** for high contrast, reader-friendly spacing, reduced motion, text size, and speech pace.
- **30-second reset** with a gentle visual breathing prompt.
- **Private by design:** phrase data and preferences are stored in the browser with `localStorage`; QuietCue sends no data to a server.

## Run it

No build process, installation, API key, account, or backend is required.

1. Download or clone this folder.
2. Open `index.html` in a current desktop browser.
3. Select a setting and communication capacity.
4. Select **Build my cue board**.

A local static server is optional, but useful for a cleaner development workflow:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

> Text-to-speech depends on browser and operating-system speech support. The rest of QuietCue works without it.

## Demo flow

This is a concise presentation flow for a 90-second to 2-minute recording:

1. Open QuietCue and describe the communication problem: speaking is not always easy on demand.
2. Select **Appointment or service** and **Very low** communication capacity.
3. Build the cue board. Point out that the wording becomes concise and low-pressure.
4. Tap **“I need a moment to find my words.”** and show it being spoken aloud.
5. Save a cue, then create a personal phrase such as “Please let my sibling explain the details after I finish.”
6. Open Accessibility Settings and show high contrast, text size, and speech pace.
7. Close with the privacy model: no login, no cloud profile, and local browser storage only.

## Technical design

```text
index.html  → semantic structure, accessible controls, and dialogs
styles.css  → responsive visual system and accessible viewing modes
app.js      → phrase selection, speech, local persistence, settings, and reset timer
```

### Data flow

```text
Setting + capacity
        ↓
Curated phrase library + personal phrases
        ↓
Filtered cue board
        ↓
Speak / save / remove locally
```

The application is deliberately static. That keeps the prototype affordable, resilient during a demo, and safer for users who may be sharing sensitive communication needs.

## Implementation notes

- Semantic landmarks, form controls, labels, live regions, and visible focus indicators support keyboard and assistive-technology use.
- All dynamic user-provided phrase text is escaped before it is rendered into the page.
- `speechSynthesis` provides text-to-speech when available.
- `localStorage` preserves settings, saved cues, and personal cues on the current browser only.
- The phrase set is authored for this project. It is intentionally concise and should be customized with user feedback before any real-world release.

## External tools and contribution disclosure

- The application is independently implemented with HTML, CSS, and vanilla JavaScript.
- It uses browser-native `localStorage` and the Web Speech API. No third-party API, hosted AI model, dataset, authentication service, analytics platform, or tracking library is used.
- The visual design and cue phrases are original project work. AI-assisted ideation and code-generation tools were used during development and should be disclosed in the hackathon submission according to the event's transparency policy.

## Future improvements

- Support multiple languages and right-to-left layouts.
- Let users organize personal phrases into situations and quick-access groups.
- Add optional offline printable cue cards.
- Co-design and validate phrasing with people who use AAC and other communication-support tools.
- Add an optional encrypted export/import flow so users can control backups across devices.

## Safety and scope

QuietCue is a communication-support tool, not an emergency or medical service. In immediate danger, users should contact local emergency services or a trusted person.
