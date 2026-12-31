(() => {
  'use strict';

  /* =========================================================
     1. CAMPO DE ESTRELLAS / DESTELLOS NOCTURNOS
     ========================================================= */
  const canvas = document.getElementById('starfield');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let stars = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initStars = () => {
      const count = Math.min(95, Math.floor((window.innerWidth * window.innerHeight) / 13500));
      const colors = ['#ffffff', '#f4d35e', '#ff8fab', '#48bfe3', '#ffe89e'];
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.5,
        vy: -(Math.random() * 0.25 + 0.07),
        alpha: Math.random() * 0.65 + 0.25,
        twinkle: Math.random() * 0.02 + 0.005,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const animateStars = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.y += s.vy;
        s.alpha += s.twinkle;
        if (s.alpha > 0.95 || s.alpha < 0.2) s.twinkle *= -1;
        if (s.y < -5) {
          s.y = canvas.height + 5;
          s.x = Math.random() * canvas.width;
        }
        ctx.globalAlpha = Math.max(0.15, Math.min(1, s.alpha));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(animateStars);
    };

    resizeCanvas();
    initStars();
    animateStars();
    window.addEventListener('resize', () => {
      resizeCanvas();
      initStars();
    });
  }

  /* =========================================================
     2. PANTALLA 1 (INTRO): ELEMENTOS FLOTANTES & TRANSICIÓN
     ========================================================= */
  const orbitItems = document.querySelectorAll('.orbit-item');
  if (orbitItems.length > 0) {
    orbitItems.forEach((btn) => {
      const img = btn.querySelector('.orbit-img');
      if (img) {
        img.addEventListener('error', () => btn.classList.add('is-fallback'));
        if (img.complete && img.naturalWidth === 0) {
          btn.classList.add('is-fallback');
        }
      }
    });

    const elementMessages = {
      birrete: {
        name: 'Licenciada Dayana 🎓',
        icon: '🎓',
        msg: '¡Muchísimas felicidades, Licenciada! Te esforzaste muchísimo y lo lograste.',
      },
      dorama: {
        name: 'Modo K-Drama 🎬',
        icon: '🎬',
        msg: 'Que tu 2027 tenga los mejores plot twists y un final tan feliz como un buen K-Drama.',
      },
      the100: {
        name: 'Superviviente de The 100 🌍',
        icon: '🌍',
        msg: 'Si pudiste verte Los 100 completa sin descanso, puedes con cualquier meta este 2027.',
      },
      gym: {
        name: 'Fuerza & Gym 💪',
        icon: '💪',
        msg: 'Que nunca te falten energía, fuerza y esas ganas de superarte cada día.',
      },
      canto: {
        name: 'Tu Voz & Melodía 🎤',
        icon: '🎤',
        msg: 'Que este nuevo año te traiga melodías que te hagan volver a cantar con el corazón.',
      },
      libros: {
        name: 'Vocación de Profesora 📚',
        icon: '📚',
        msg: 'El mundo necesita más profesoras con tu corazón. ¡Tus futuros alumnos tienen mucha suerte!',
      },
    };

    const toastEl = document.getElementById('element-toast');
    const toastAvatar = document.getElementById('toast-avatar');
    const toastName = document.getElementById('toast-name');
    const toastMsg = document.getElementById('toast-msg');
    const toastClose = document.getElementById('toast-close');
    let toastTimer = null;

    const hideToast = () => {
      if (!toastEl) return;
      toastEl.classList.remove('is-visible');
      toastEl.setAttribute('aria-hidden', 'true');
    };

    const showElementMessage = (key) => {
      const data = elementMessages[key];
      if (!data || !toastEl) return;
      toastAvatar.textContent = data.icon;
      toastName.textContent = data.name;
      toastMsg.textContent = data.msg;
      toastEl.setAttribute('aria-hidden', 'false');
      toastEl.classList.add('is-visible');

      clearTimeout(toastTimer);
      toastTimer = setTimeout(hideToast, 6000);
    };

    orbitItems.forEach((btn) => {
      btn.addEventListener('click', () => showElementMessage(btn.dataset.element));
    });
    if (toastClose) toastClose.addEventListener('click', hideToast);
  }

  // Transición suave al darle play al 2027
  const enterBtn = document.getElementById('enter-timeline-btn');
  if (enterBtn) {
    enterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetUrl = enterBtn.getAttribute('href');
      document.body.classList.add('is-transitioning');
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 420);
    });
  }

  /* =========================================================
     3. PANTALLA 2: SECCIÓN A - SOBRE Y CARTA
     ========================================================= */
  const envelope = document.getElementById('magic-envelope');
  const parchmentLetter = document.getElementById('parchment-letter');
  const closeLetterBtn = document.getElementById('close-letter-btn');

  if (envelope && parchmentLetter && closeLetterBtn) {
    const toggleLetter = (open) => {
      envelope.classList.toggle('is-open', open);
      envelope.setAttribute('aria-expanded', String(open));
      parchmentLetter.classList.toggle('is-visible', open);
      parchmentLetter.setAttribute('aria-hidden', String(!open));
    };

    envelope.addEventListener('click', () => {
      toggleLetter(!envelope.classList.contains('is-open'));
    });

    envelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleLetter(!envelope.classList.contains('is-open'));
      }
    });

    closeLetterBtn.addEventListener('click', () => toggleLetter(false));
  }

  /* =========================================================
     4. SECCIÓN B: TU PERFIL DE PROTAGONISTA 2027 (QUIZ)
     ========================================================= */
  const quizForm = document.getElementById('timeline-quiz-form');
  const quizResult = document.getElementById('quiz-result');
  const quizResultTitle = document.getElementById('quiz-result-title');
  const quizResultText = document.getElementById('quiz-result-text');
  const quizResetBtn = document.getElementById('quiz-reset-btn');

  if (quizForm && quizResult && quizResultText && quizResetBtn) {
    const q1Map = {
      ost: 'con escenas dignas del mejor K-Drama',
      triumph: 'celebrando en grande tu título de Licenciada',
      cozy: 'disfrutando capítulos llenos de paz y sonrisas',
    };

    const q2Map = {
      marathon: 'resistencia a prueba de maratones de The 100',
      leader: 'liderazgo con corazón de Profesora',
      team: 'lealtad y espíritu de «May we meet again»',
    };

    const q3Map = {
      gym: 'toda la fuerza de regreso en el gym',
      sing: 'tu voz brillando de nuevo frente al micrófono',
      combo: 'entrenando fuerte, cantando con el alma e inspirando en el aula',
    };

    quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(quizForm);
      const q1 = data.get('q1');
      const q2 = data.get('q2');
      const q3 = data.get('q3');

      if (quizResultTitle) {
        quizResultTitle.textContent = 'Resultado: Protagonista Indiscutible';
      }
      quizResultText.textContent =
        `Mitad heroína de The 100, mitad Licenciada imparable. Tu 2027 viene con calificación perfecta y puras escenas épicas: ${q1Map[q1]}, ${q2Map[q2]} y ${q3Map[q3]}.`;

      quizForm.hidden = true;
      quizResult.hidden = false;
    });

    quizResetBtn.addEventListener('click', () => {
      quizForm.reset();
      quizResult.hidden = true;
      quizForm.hidden = false;
    });
  }

  /* =========================================================
     5. SECCIÓN C: FRASCO DE DESEOS Y FRASES (12 FRASES)
     ========================================================= */
  const wishJarBtn = document.getElementById('wish-jar-btn');
  const wishNote = document.getElementById('wish-note');
  const wishNoteSource = document.getElementById('wish-note-source');
  const wishNoteText = document.getElementById('wish-note-text');

  if (wishJarBtn && wishNote && wishNoteSource && wishNoteText) {
    const wishes = [
      {
        source: 'Orgullo Total 🎓',
        text: '¡Oficialmente Licenciada y Profesora! Todo tu esfuerzo valió la pena, Dayana. El 2027 apenas es el comienzo de todo lo grande que vas a lograr.',
      },
      {
        source: 'The 100 • Maratón 🌍',
        text: 'Si sobreviviste a verte Los 100 completa sin descanso, ya demostraste que tienes la resistencia para conquistar cualquier meta este 2027.',
      },
      {
        source: 'May We Meet Again ✨',
        text: 'Como dicen en The 100: «May we meet again»… y que cada reencuentro y nuevo comienzo este año te encuentre feliz, fuerte y brillando.',
      },
      {
        source: 'Guion de K-Drama 🎬',
        text: 'Deseo de temporada: que tu 2027 tenga los plot twists más bonitos, momentos de película bajo las estrellas y cero dramas innecesarios.',
      },
      {
        source: 'Profe Dayana 📚',
        text: 'Tus futuros alumnos no saben la suerte que tienen de encontrarse con una profesora tan dedicada, humana y con tanta luz como tú.',
      },
      {
        source: 'Energía Gym 💪',
        text: 'Que este 2027 vuelva esa disciplina imparable del gym: más fuerza, más salud y esa sensación increíble de superarte cada día.',
      },
      {
        source: 'Vuelve el Micrófono 🎤',
        text: 'Ojalá este nuevo año te regale mil excusas para volver a cantar como antes, con el corazón lleno y una sonrisa enorme.',
      },
      {
        source: 'OST Favorito 🎵',
        text: 'Cada gran protagonista necesita su propia banda sonora. Que el 2027 suene a tus canciones favoritas y a pura alegría.',
      },
      {
        source: 'Amistad 💖',
        text: 'Qué orgullo celebrar tu graduación y empezar contigo la temporada 2027. Nunca olvides lo mucho que vales, Dayana.',
      },
      {
        source: 'Capítulo 01 • 2027 🌟',
        text: 'Cerraste una etapa gigante con broche de oro. Ahora toca disfrutar el estreno de tu nueva vida profesional con toda la confianza del mundo.',
      },
      {
        source: 'Superviviente Estelar 🚀',
        text: 'Ni el Monte Weather ni los exámenes finales pudieron contigo. ¡Este 2027 es completamente tuyo, Licenciada!',
      },
      {
        source: 'Feliz Año Nuevo 2027 🥂',
        text: 'Por un 2027 lleno de salud, éxito en tus clases, maratones épicas, tardes de canto y sueños cumplidos.',
      },
    ];

    let lastWishIndex = -1;

    wishJarBtn.addEventListener('click', () => {
      let idx;
      do {
        idx = Math.floor(Math.random() * wishes.length);
      } while (idx === lastWishIndex && wishes.length > 1);
      lastWishIndex = idx;

      wishJarBtn.classList.remove('is-shaking');
      void wishJarBtn.offsetWidth;
      wishJarBtn.classList.add('is-shaking');

      wishNoteSource.textContent = wishes[idx].source;
      wishNoteText.textContent = wishes[idx].text;

      wishNote.classList.remove('is-pop');
      void wishNote.offsetWidth;
      wishNote.classList.add('is-pop');
    });
  }

  /* =========================================================
     6. SECCIÓN D: REPRODUCTOR DE AUDIO Y BOTONES FLOTANTES
     ========================================================= */
  const coverImg = document.getElementById('player-cover');
  if (coverImg) {
    const coverWrap = coverImg.closest('.spotify-cover-wrap');
    coverImg.addEventListener('error', () => coverWrap.classList.add('is-fallback'));
    if (coverImg.complete && coverImg.naturalWidth === 0) {
      coverWrap.classList.add('is-fallback');
    }
  }

  const audio = document.getElementById('bg-audio');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const floatMusicBtn = document.getElementById('float-music-btn');
  const floatTopBtn = document.getElementById('float-top-btn');
  const playIcon = document.getElementById('play-icon');
  const progressBar = document.getElementById('progress-bar');
  const progressFill = document.getElementById('progress-fill');
  const currentTimeEl = document.getElementById('current-time');
  const durationTimeEl = document.getElementById('duration-time');
  const audioStatus = document.getElementById('audio-status');
  const spotifyCard = document.querySelector('.spotify-card');

  if (audio && playPauseBtn) {
    let audioMissing = false;
    const missingMsg = 'Agrega ./assets/cancion.mp3 para escucharla 🎵';

    const formatTime = (seconds) => {
      if (!Number.isFinite(seconds)) return '0:00';
      const m = Math.floor(seconds / 60);
      const s = Math.floor(seconds % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const updatePlayState = (isPlaying) => {
      playIcon.textContent = isPlaying ? '❚❚' : '▶';
      if (spotifyCard) spotifyCard.classList.toggle('is-playing', isPlaying);
      if (floatMusicBtn) {
        floatMusicBtn.classList.toggle('is-active', isPlaying);
        floatMusicBtn.textContent = isPlaying ? '❚❚' : '🎵';
      }
      if (!audioMissing && audioStatus) {
        audioStatus.textContent = isPlaying ? 'Sonando ahora 💖' : 'En pausa ✨';
      }
    };

    const toggleAudio = () => {
      if (audio.paused) {
        audio.play().then(() => {
          audioMissing = false;
          updatePlayState(true);
        }).catch(() => {
          audioMissing = true;
          if (audioStatus) audioStatus.textContent = missingMsg;
          updatePlayState(false);
        });
      } else {
        audio.pause();
        updatePlayState(false);
      }
    };

    playPauseBtn.addEventListener('click', toggleAudio);
    if (floatMusicBtn) floatMusicBtn.addEventListener('click', toggleAudio);

    audio.addEventListener('loadedmetadata', () => {
      if (durationTimeEl) durationTimeEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
      if (!audio.duration) return;
      const pct = (audio.currentTime / audio.duration) * 100;
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (progressBar) progressBar.setAttribute('aria-valuenow', String(Math.round(pct)));
      if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener('ended', () => {
      updatePlayState(false);
    });

    audio.addEventListener('error', () => {
      audioMissing = true;
      if (audioStatus) audioStatus.textContent = missingMsg;
      updatePlayState(false);
    });

    if (progressBar) {
      progressBar.addEventListener('click', (e) => {
        if (!audio.duration) return;
        const rect = progressBar.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        audio.currentTime = ratio * audio.duration;
      });
    }
  }

  if (floatTopBtn) {
    floatTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =========================================================
     7. SECCIÓN E: FLIP CARDS
     ========================================================= */
  document.querySelectorAll('.flip-card').forEach((card) => {
    const flip = () => {
      const flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(flipped));
    };
    card.addEventListener('click', flip);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flip();
      }
    });
  });

  /* =========================================================
     8. ANIMACIONES SUAVES AL HACER SCROLL
     ========================================================= */
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length > 0) {
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-revealed'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealItems.forEach((el) => observer.observe(el));
    }
  }
})();
