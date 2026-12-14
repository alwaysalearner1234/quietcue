(() => {
  'use strict';

  const STORAGE_KEYS = {
    settings: 'quietcue.settings.v1',
    saved: 'quietcue.saved.v1',
    personal: 'quietcue.personal.v1'
  };

  const CONTEXTS = {
    classroom: {
      title: 'Classroom<br />or learning',
      name: 'classroom or learning',
      description: 'Cues for asking for time, clarity, and support.',
      stageDescription: 'Use a few clear words to ask for what helps you learn.',
      phrases: [
        { id: 'classroom-time', label: 'More time', text: 'I need a moment to process that.', category: 'time', icon: '◴', theme: 'pause' },
        { id: 'classroom-repeat', label: 'Repeat that', text: 'Could you say that one more time, a little slower?', category: 'clarity', icon: '⌁', theme: 'clarity' },
        { id: 'classroom-write', label: 'Writing helps', text: 'Could I write my response instead?', category: 'clarity', icon: '✎', theme: 'clarity' },
        { id: 'classroom-break', label: 'Need a pause', text: 'I need a short break. I will come back.', category: 'boundary', icon: '⊘', theme: 'boundary' },
        { id: 'classroom-question', label: 'Ready to ask', text: 'I have a question when there is a good moment.', category: 'connection', icon: '♡', theme: 'connect' },
        { id: 'classroom-check', label: 'Check in', text: 'Could you check that I understood the next step?', category: 'clarity', icon: '✓', theme: 'clarity' }
      ]
    },
    appointment: {
      title: 'Appointment<br />or service',
      name: 'an appointment or service',
      description: 'Cues for being heard, getting information, and setting a pace.',
      stageDescription: 'You deserve enough time and clear information to participate.',
      phrases: [
        { id: 'appointment-time', label: 'Need a moment', text: 'I need a moment to find my words.', category: 'time', icon: '◴', theme: 'pause' },
        { id: 'appointment-simple', label: 'One step at a time', text: 'Please explain that one step at a time.', category: 'clarity', icon: '⌁', theme: 'clarity' },
        { id: 'appointment-write', label: 'Write it down', text: 'Could you write down the next steps for me?', category: 'clarity', icon: '✎', theme: 'clarity' },
        { id: 'appointment-pause', label: 'Short pause', text: 'I need a short pause before we continue.', category: 'boundary', icon: '⊘', theme: 'boundary' },
        { id: 'appointment-notes', label: 'I brought notes', text: 'I brought notes to help me communicate.', category: 'connection', icon: '♡', theme: 'connect' },
        { id: 'appointment-direct', label: 'Speak to me', text: 'Could you speak directly to me, please?', category: 'connection', icon: '●', theme: 'connect' }
      ]
    },
    work: {
      title: 'Work or<br />a meeting',
      name: 'work or a meeting',
      description: 'Cues for contributing clearly while protecting your capacity.',
      stageDescription: 'A short cue can create the space you need to contribute.',
      phrases: [
        { id: 'work-time', label: 'Think first', text: 'I would like a moment to think before I answer.', category: 'time', icon: '◴', theme: 'pause' },
        { id: 'work-writing', label: 'Send it in writing', text: 'Could you send that in writing?', category: 'clarity', icon: '✎', theme: 'clarity' },
        { id: 'work-action', label: 'Clarify the action', text: 'Can we make the next action clear?', category: 'clarity', icon: '⌁', theme: 'clarity' },
        { id: 'work-break', label: 'Step away', text: 'I need to step away briefly. I will be back soon.', category: 'boundary', icon: '⊘', theme: 'boundary' },
        { id: 'work-add', label: 'Something to add', text: 'I have something to add when there is a pause.', category: 'connection', icon: '♡', theme: 'connect' },
        { id: 'work-point', label: 'One point at a time', text: 'Could we take this one point at a time?', category: 'clarity', icon: '✓', theme: 'clarity' }
      ]
    },
    social: {
      title: 'Social<br />space',
      name: 'a social space',
      description: 'Cues for connection, quiet, and a comfortable exit.',
      stageDescription: 'Connection does not have to look loud or effortless.',
      phrases: [
        { id: 'social-energy', label: 'Low energy', text: 'I am glad to be here. I have low energy today.', category: 'time', icon: '◴', theme: 'pause' },
        { id: 'social-slow', label: 'Slow it down', text: 'Could we slow the conversation down a little?', category: 'clarity', icon: '⌁', theme: 'clarity' },
        { id: 'social-quiet', label: 'Need quiet', text: 'I need some quiet for a moment.', category: 'boundary', icon: '⊘', theme: 'boundary' },
        { id: 'social-listening', label: 'I am listening', text: 'I am listening, even if I am not speaking much.', category: 'connection', icon: '♡', theme: 'connect' },
        { id: 'social-question', label: 'Help me join', text: 'I would like to join in. Could you ask me a direct question?', category: 'connection', icon: '●', theme: 'connect' },
        { id: 'social-leave', label: 'Ready to leave', text: 'I am ready to head out soon. Thank you for having me.', category: 'boundary', icon: '✓', theme: 'boundary' }
      ]
    },
    public: {
      title: 'Public<br />place',
      name: 'a public place',
      description: 'Cues for seeking help, getting space, and being understood.',
      stageDescription: 'Clear, small requests can make a public moment more manageable.',
      phrases: [
        { id: 'public-help', label: 'Need help', text: 'I need help, please.', category: 'time', icon: '◴', theme: 'pause' },
        { id: 'public-moment', label: 'A moment', text: 'Could you give me a moment?', category: 'time', icon: '⌁', theme: 'clarity' },
        { id: 'public-short', label: 'Short questions', text: 'I communicate best with short questions.', category: 'clarity', icon: '✎', theme: 'clarity' },
        { id: 'public-write', label: 'Write it down', text: 'Could you write that down?', category: 'clarity', icon: '✓', theme: 'clarity' },
        { id: 'public-quiet', label: 'Quieter place', text: 'I need a quieter place, if possible.', category: 'boundary', icon: '⊘', theme: 'boundary' },
        { id: 'public-patience', label: 'Thank you', text: 'Thank you for being patient with me.', category: 'connection', icon: '♡', theme: 'connect' }
      ]
    }
  };

  const ENERGY = {
    low: {
      label: 'Very low',
      railDescription: 'Keep it short today',
      stageTitle: 'You can say only what you need.',
      cue: { id: 'energy-low-time', label: 'Keep it simple', text: 'I need a moment.', category: 'time', icon: '◴', theme: 'pause' },
      cueTwo: { id: 'energy-low-boundary', label: 'Give me time', text: 'Please give me a little time.', category: 'boundary', icon: '⊘', theme: 'boundary' }
    },
    steady: {
      label: 'Steady',
      railDescription: 'You can explain a little',
      stageTitle: 'You have room to find the words.',
      cue: { id: 'energy-steady-time', label: 'Organize thoughts', text: 'I can explain, but I need a moment to organize my thoughts.', category: 'time', icon: '◴', theme: 'pause' },
      cueTwo: { id: 'energy-steady-connect', label: 'Ready to continue', text: 'I am ready to continue.', category: 'connection', icon: '♡', theme: 'connect' }
    },
    ready: {
      label: 'Ready',
      railDescription: 'You can start a conversation',
      stageTitle: 'Start with a cue that feels like you.',
      cue: { id: 'energy-ready-connect', label: 'I would like to speak', text: 'I would like to say something.', category: 'connection', icon: '♡', theme: 'connect' },
      cueTwo: { id: 'energy-ready-clarity', label: 'Explain a need', text: 'Can I explain what I need?', category: 'clarity', icon: '⌁', theme: 'clarity' }
    }
  };

  const defaultSettings = {
    highContrast: false,
    readerMode: false,
    reduceMotion: false,
    textSize: 100,
    voiceRate: 0.85
  };

  const load = (key, fallback) => {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const value = JSON.parse(raw);
      return value ?? fallback;
    } catch {
      return fallback;
    }
  };

  const save = (key, value) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // QuietCue still works if browser storage is unavailable.
    }
  };

  const initialSettings = load(STORAGE_KEYS.settings, {});
  const state = {
    context: 'classroom',
    energy: 'low',
    filter: 'all',
    settings: { ...defaultSettings, ...(initialSettings && typeof initialSettings === 'object' ? initialSettings : {}) },
    saved: Array.isArray(load(STORAGE_KEYS.saved, [])) ? load(STORAGE_KEYS.saved, []) : [],
    personal: Array.isArray(load(STORAGE_KEYS.personal, [])) ? load(STORAGE_KEYS.personal, []) : [],
    speakingId: null,
    speechToken: 0,
    resetTimer: null,
    resetRunning: false
  };

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const element = (id) => document.getElementById(id);

  const els = {
    welcome: element('welcome-view'),
    board: element('board-view'),
    homeLink: element('home-link'),
    createBoard: element('create-board-button'),
    backToWelcome: element('back-to-welcome'),
    changeCapacity: element('change-capacity'),
    contextChoices: $$('.context-choice'),
    energyChoices: $$('.energy-choice'),
    railContextTitle: element('rail-context-title'),
    railContextDescription: element('rail-context-description'),
    capacityDisplay: element('capacity-display'),
    stageEyebrow: element('stage-eyebrow'),
    stageTitle: element('stage-title'),
    stageDescription: element('stage-description'),
    filterButtons: $$('.filter-button'),
    cueGrid: element('cue-grid'),
    cueCount: element('cue-count'),
    savedSection: element('saved-section'),
    savedGrid: element('saved-grid'),
    clearSaved: element('clear-saved'),
    speakBoard: element('speak-board'),
    stopSpeaking: element('stop-speaking'),
    settingsButton: element('settings-button'),
    settingsDrawer: element('settings-drawer'),
    settingsBackdrop: element('settings-backdrop'),
    closeSettings: element('close-settings'),
    contrastToggle: element('contrast-toggle'),
    readerToggle: element('reader-toggle'),
    motionToggle: element('motion-toggle'),
    textSize: element('text-size'),
    textSizeOutput: element('text-size-output'),
    voiceRate: element('voice-rate'),
    voiceRateOutput: element('voice-rate-output'),
    openComposer: element('open-composer'),
    composerModal: element('composer-modal'),
    personalLabel: element('personal-label'),
    personalPhrase: element('personal-phrase'),
    phraseCount: element('phrase-count'),
    savePersonalCue: element('save-personal-cue'),
    openReset: element('open-reset'),
    resetModal: element('reset-modal'),
    resetInstruction: element('reset-instruction'),
    breathOrb: element('breath-orb'),
    startReset: element('start-reset'),
    toast: element('toast')
  };

  const escapeHTML = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  const heartIcon = (filled) => filled ? '♥' : '♡';

  function currentPhrases() {
    const allContextPhrases = CONTEXTS[state.context].phrases;
    // Very-low capacity prioritizes the shortest core requests over social prompts.
    const contextPhrases = state.energy === 'low'
      ? allContextPhrases.filter((phrase) => phrase.category !== 'connection')
      : allContextPhrases;
    const energyPhrases = [ENERGY[state.energy].cue, ENERGY[state.energy].cueTwo];
    const personal = state.personal.filter((cue) => cue.context === state.context || cue.context === 'all');
    return [...contextPhrases, ...energyPhrases, ...personal];
  }

  function filteredPhrases() {
    const phrases = currentPhrases();
    return state.filter === 'all' ? phrases : phrases.filter((phrase) => phrase.category === state.filter);
  }

  function isSaved(id) {
    return state.saved.some((phrase) => phrase.id === id);
  }

  function createCueCard(phrase, options = {}) {
    const saved = isSaved(phrase.id);
    const speaking = phrase.id === state.speakingId;
    const personal = Boolean(phrase.personal);
    const compact = Boolean(options.compact);
    const phraseText = escapeHTML(phrase.text);
    const label = escapeHTML(phrase.label);
    const cardClass = `cue-card card-${escapeHTML(phrase.theme || 'custom')}${speaking ? ' speaking' : ''}${compact ? ' compact' : ''}`;
    const action = personal
      ? `<button class="cue-action" type="button" data-delete-personal="${escapeHTML(phrase.id)}" aria-label="Remove personal cue: ${label}" title="Remove personal cue">×</button>`
      : `<button class="cue-action${saved ? ' is-saved' : ''}" type="button" data-save-cue="${escapeHTML(phrase.id)}" aria-pressed="${saved}" aria-label="${saved ? 'Remove' : 'Save'} cue: ${label}" title="${saved ? 'Remove from saved cues' : 'Save this cue'}">${heartIcon(saved)}</button>`;

    return `
      <article class="${cardClass}">
        <button class="cue-main" type="button" data-speak-cue="${escapeHTML(phrase.id)}" aria-label="Speak: ${phraseText}">
          <span class="cue-icon" aria-hidden="true">${escapeHTML(phrase.icon || '✦')}</span>
          <span class="cue-text">
            <span class="cue-label">${label}</span>
            <span class="cue-phrase">${phraseText}</span>
          </span>
        </button>
        ${action}
      </article>`;
  }

  function renderChoices() {
    els.contextChoices.forEach((button) => {
      const selected = button.dataset.context === state.context;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-checked', String(selected));
    });
    els.energyChoices.forEach((button) => {
      const selected = button.dataset.energy === state.energy;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-checked', String(selected));
    });
  }

  function renderBoard() {
    const context = CONTEXTS[state.context];
    const energy = ENERGY[state.energy];
    const phrases = filteredPhrases();

    els.railContextTitle.innerHTML = context.title;
    els.railContextDescription.textContent = context.description;
    els.capacityDisplay.className = `capacity-display ${state.energy}`;
    els.capacityDisplay.innerHTML = `<span class="energy-orb ${state.energy}" aria-hidden="true"></span><strong>${energy.label}</strong><small>${energy.railDescription}</small>`;
    els.stageEyebrow.innerHTML = '<span class="eyebrow-dot" aria-hidden="true"></span> A low-pressure place to begin';
    els.stageTitle.textContent = energy.stageTitle;
    els.stageDescription.textContent = context.stageDescription;
    els.filterButtons.forEach((button) => button.classList.toggle('active', button.dataset.filter === state.filter));
    els.cueCount.textContent = `${phrases.length} ${phrases.length === 1 ? 'cue' : 'cues'}`;

    if (phrases.length) {
      els.cueGrid.innerHTML = phrases.map((phrase) => createCueCard(phrase)).join('');
    } else {
      els.cueGrid.innerHTML = `<div class="empty-state"><strong>Nothing in this group yet.</strong><p>Choose “All cues” or try a different kind of support.</p></div>`;
    }

    renderSaved();
    renderChoices();
  }

  function renderSaved() {
    if (!state.saved.length) {
      els.savedSection.hidden = true;
      els.savedGrid.innerHTML = '';
      return;
    }
    els.savedSection.hidden = false;
    els.savedGrid.innerHTML = state.saved.map((phrase) => createCueCard(phrase, { compact: true })).join('');
  }

  function persistSaved() {
    save(STORAGE_KEYS.saved, state.saved);
  }

  function persistPersonal() {
    save(STORAGE_KEYS.personal, state.personal);
  }

  function toggleSavedCue(id) {
    const source = [...currentPhrases(), ...state.saved].find((phrase) => phrase.id === id);
    if (!source) return;

    if (isSaved(id)) {
      state.saved = state.saved.filter((phrase) => phrase.id !== id);
      showToast('Cue removed from your saved library.');
    } else {
      state.saved = [{ ...source }, ...state.saved];
      showToast('Cue saved for next time.');
    }
    persistSaved();
    renderBoard();
  }

  function removePersonalCue(id) {
    const cue = state.personal.find((entry) => entry.id === id);
    if (!cue) return;
    state.personal = state.personal.filter((entry) => entry.id !== id);
    state.saved = state.saved.filter((entry) => entry.id !== id);
    persistPersonal();
    persistSaved();
    renderBoard();
    showToast('Your personal cue was removed.');
  }

  function cueById(id) {
    return [...currentPhrases(), ...state.saved].find((phrase) => phrase.id === id);
  }

  function rateLabel(value) {
    const rate = Number(value);
    if (rate <= .75) return 'Slower';
    if (rate >= 1.05) return 'Brisk';
    return 'Comfortable';
  }

  function updateSettingControls() {
    const { settings } = state;
    document.body.classList.toggle('high-contrast', Boolean(settings.highContrast));
    document.body.classList.toggle('reader-mode', Boolean(settings.readerMode));
    document.body.classList.toggle('reduce-motion', Boolean(settings.reduceMotion));
    document.documentElement.style.setProperty('--font-scale', String(Number(settings.textSize) / 100));

    const toggles = [
      [els.contrastToggle, settings.highContrast],
      [els.readerToggle, settings.readerMode],
      [els.motionToggle, settings.reduceMotion]
    ];
    toggles.forEach(([toggle, checked]) => toggle.setAttribute('aria-checked', String(Boolean(checked))));
    els.textSize.value = String(settings.textSize);
    els.textSizeOutput.textContent = `${settings.textSize}%`;
    els.voiceRate.value = String(settings.voiceRate);
    els.voiceRateOutput.textContent = rateLabel(settings.voiceRate);
  }

  function updateSettings(patch) {
    state.settings = { ...state.settings, ...patch };
    save(STORAGE_KEYS.settings, state.settings);
    updateSettingControls();
  }

  function showWelcome(focusEnergy = false) {
    stopSpeaking();
    els.board.hidden = true;
    els.welcome.hidden = false;
    window.scrollTo({ top: 0, behavior: state.settings.reduceMotion ? 'auto' : 'smooth' });
    if (focusEnergy) {
      window.setTimeout(() => els.energyChoices.find((button) => button.dataset.energy === state.energy)?.focus(), 80);
    }
  }

  function showBoard() {
    state.filter = 'all';
    els.welcome.hidden = true;
    els.board.hidden = false;
    renderBoard();
    window.scrollTo({ top: 0, behavior: state.settings.reduceMotion ? 'auto' : 'smooth' });
    window.setTimeout(() => els.stageTitle.focus?.(), 80);
    showToast(`Your cue board for ${CONTEXTS[state.context].name} is ready.`);
  }

  function stopSpeaking() {
    state.speechToken += 1;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (state.speakingId !== null) {
      state.speakingId = null;
      if (!els.board.hidden) renderBoard();
    }
    els.stopSpeaking.disabled = true;
  }

  function speak(phrase) {
    if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
      showToast('Text-to-speech is not available in this browser.');
      return;
    }

    const text = typeof phrase === 'string' ? phrase : phrase.text;
    const id = typeof phrase === 'string' ? 'board' : phrase.id;
    if (!text) return;

    const token = state.speechToken + 1;
    state.speechToken = token;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = Number(state.settings.voiceRate);
    utterance.pitch = 1;
    utterance.onstart = () => {
      if (token !== state.speechToken) return;
      state.speakingId = id;
      els.stopSpeaking.disabled = false;
      if (!els.board.hidden) renderBoard();
    };
    utterance.onend = () => {
      if (token !== state.speechToken) return;
      state.speakingId = null;
      els.stopSpeaking.disabled = true;
      if (!els.board.hidden) renderBoard();
    };
    utterance.onerror = (event) => {
      if (token !== state.speechToken || event.error === 'canceled') return;
      state.speakingId = null;
      els.stopSpeaking.disabled = true;
      if (!els.board.hidden) renderBoard();
      showToast('QuietCue could not speak that phrase. Please try again.');
    };

    window.speechSynthesis.speak(utterance);
  }

  let toastTimer;
  function showToast(message) {
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.hidden = false;
    toastTimer = window.setTimeout(() => { els.toast.hidden = true; }, 3200);
  }

  function openSettings() {
    els.settingsBackdrop.hidden = false;
    els.settingsDrawer.hidden = false;
    els.settingsDrawer.setAttribute('aria-hidden', 'false');
    els.settingsButton.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-modal-open');
    window.setTimeout(() => els.closeSettings.focus(), 0);
  }

  function closeSettings() {
    els.settingsBackdrop.hidden = true;
    els.settingsDrawer.hidden = true;
    els.settingsDrawer.setAttribute('aria-hidden', 'true');
    els.settingsButton.setAttribute('aria-expanded', 'false');
    if (!document.querySelector('.modal-backdrop:not([hidden])')) document.body.classList.remove('is-modal-open');
    els.settingsButton.focus();
  }

  function openModal(modal) {
    modal.hidden = false;
    document.body.classList.add('is-modal-open');
    if (modal === els.composerModal) {
      window.setTimeout(() => els.personalPhrase.focus(), 0);
    } else {
      window.setTimeout(() => els.startReset.focus(), 0);
    }
  }

  function closeModal(modal) {
    if (modal === els.resetModal) resetExercise();
    modal.hidden = true;
    if (!els.settingsDrawer || els.settingsDrawer.hidden) document.body.classList.remove('is-modal-open');
  }

  function resetComposer() {
    els.personalLabel.value = '';
    els.personalPhrase.value = '';
    els.phraseCount.textContent = '0 / 240';
  }

  function savePersonalCue() {
    const text = els.personalPhrase.value.trim();
    const labelInput = els.personalLabel.value.trim();
    if (!text) {
      showToast('Write the words you want QuietCue to hold for you.');
      els.personalPhrase.focus();
      return;
    }

    const fallbackLabel = text.length > 32 ? `${text.slice(0, 29).trim()}…` : text;
    const cue = {
      id: `personal-${Date.now()}`,
      label: labelInput || fallbackLabel,
      text,
      category: 'connection',
      icon: '✦',
      theme: 'custom',
      personal: true,
      context: state.context
    };

    state.personal = [cue, ...state.personal];
    state.saved = [cue, ...state.saved.filter((entry) => entry.id !== cue.id)];
    persistPersonal();
    persistSaved();
    closeModal(els.composerModal);
    resetComposer();
    renderBoard();
    showToast('Your personal cue is ready and saved.');
  }

  const resetSteps = [
    { text: 'Breathe in gently', duration: 3000 },
    { text: 'Hold, if that feels okay', duration: 2000 },
    { text: 'Breathe out slowly', duration: 5000 }
  ];

  function resetExercise() {
    window.clearTimeout(state.resetTimer);
    state.resetRunning = false;
    els.breathOrb.classList.remove('is-breathing');
    els.breathOrb.querySelector('span').textContent = 'Ready';
    els.resetInstruction.textContent = 'You do not need to fix anything right now. Just follow the circle when you are ready.';
    els.startReset.textContent = 'Begin a quiet reset';
  }

  function runResetStep(stepIndex = 0, round = 0) {
    if (!state.resetRunning) return;
    const step = resetSteps[stepIndex];
    els.breathOrb.querySelector('span').textContent = step.text.replace(' gently', '').replace(', if that feels okay', '').replace(' slowly', '');
    els.resetInstruction.textContent = `${step.text}. Let your shoulders be exactly where they are.`;
    state.resetTimer = window.setTimeout(() => {
      const nextIndex = stepIndex + 1;
      if (nextIndex < resetSteps.length) {
        runResetStep(nextIndex, round);
      } else if (round < 2) {
        runResetStep(0, round + 1);
      } else {
        state.resetRunning = false;
        els.breathOrb.classList.remove('is-breathing');
        els.breathOrb.querySelector('span').textContent = 'Done';
        els.resetInstruction.textContent = 'You made room for a pause. Take the next small step only when you are ready.';
        els.startReset.textContent = 'Start again';
      }
    }, step.duration);
  }

  function startReset() {
    if (state.resetRunning) {
      resetExercise();
      return;
    }
    state.resetRunning = true;
    els.breathOrb.classList.add('is-breathing');
    els.startReset.textContent = 'Stop reset';
    runResetStep();
  }

  function bindEvents() {
    els.contextChoices.forEach((button) => {
      button.addEventListener('click', () => {
        state.context = button.dataset.context;
        renderChoices();
      });
    });

    els.energyChoices.forEach((button) => {
      button.addEventListener('click', () => {
        state.energy = button.dataset.energy;
        renderChoices();
      });
    });

    els.createBoard.addEventListener('click', showBoard);
    els.backToWelcome.addEventListener('click', () => showWelcome(false));
    els.changeCapacity.addEventListener('click', () => showWelcome(true));
    els.homeLink.addEventListener('click', (event) => { event.preventDefault(); showWelcome(false); });

    els.filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        state.filter = button.dataset.filter;
        renderBoard();
      });
    });

    const delegateCueEvents = (event) => {
      const speakButton = event.target.closest('[data-speak-cue]');
      const saveButton = event.target.closest('[data-save-cue]');
      const deleteButton = event.target.closest('[data-delete-personal]');
      if (speakButton) {
        const cue = cueById(speakButton.dataset.speakCue);
        if (cue) speak(cue);
      }
      if (saveButton) toggleSavedCue(saveButton.dataset.saveCue);
      if (deleteButton) removePersonalCue(deleteButton.dataset.deletePersonal);
    };
    els.cueGrid.addEventListener('click', delegateCueEvents);
    els.savedGrid.addEventListener('click', delegateCueEvents);

    els.speakBoard.addEventListener('click', () => {
      const phrases = filteredPhrases();
      if (!phrases.length) {
        showToast('Choose a cue group with phrases first.');
        return;
      }
      speak({ id: 'board', text: phrases.map((phrase) => phrase.text).join(' ') });
    });
    els.stopSpeaking.addEventListener('click', stopSpeaking);

    els.clearSaved.addEventListener('click', () => {
      if (!state.saved.length) return;
      state.saved = [];
      persistSaved();
      renderBoard();
      showToast('Saved cues cleared from this device.');
    });

    els.settingsButton.addEventListener('click', openSettings);
    els.closeSettings.addEventListener('click', closeSettings);
    els.settingsBackdrop.addEventListener('click', closeSettings);
    els.contrastToggle.addEventListener('click', () => updateSettings({ highContrast: !state.settings.highContrast }));
    els.readerToggle.addEventListener('click', () => updateSettings({ readerMode: !state.settings.readerMode }));
    els.motionToggle.addEventListener('click', () => updateSettings({ reduceMotion: !state.settings.reduceMotion }));
    els.textSize.addEventListener('input', () => updateSettings({ textSize: Number(els.textSize.value) }));
    els.voiceRate.addEventListener('input', () => updateSettings({ voiceRate: Number(els.voiceRate.value) }));

    els.openComposer.addEventListener('click', () => openModal(els.composerModal));
    els.personalPhrase.addEventListener('input', () => {
      els.phraseCount.textContent = `${els.personalPhrase.value.length} / 240`;
    });
    els.savePersonalCue.addEventListener('click', savePersonalCue);

    els.openReset.addEventListener('click', () => openModal(els.resetModal));
    els.startReset.addEventListener('click', startReset);

    $$('[data-close-modal]').forEach((button) => {
      button.addEventListener('click', () => closeModal(element(button.dataset.closeModal)));
    });

    $$('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) closeModal(backdrop);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!els.composerModal.hidden) closeModal(els.composerModal);
      else if (!els.resetModal.hidden) closeModal(els.resetModal);
      else if (!els.settingsDrawer.hidden) closeSettings();
    });

    window.addEventListener('beforeunload', () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    });
  }

  function initialize() {
    updateSettingControls();
    renderChoices();
    bindEvents();
  }

  initialize();
})();
