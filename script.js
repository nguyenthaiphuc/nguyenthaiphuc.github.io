(() => {
  const html = document.documentElement;

  // 1. Theme persistence
  const THEME_KEY = 'portfolio_theme_v1';
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    html.setAttribute('data-theme', savedTheme);
  }

  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
  });

  // 2. Mobile navigation
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  mobileToggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', String(open));
  });

  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. Scroll progress & active nav section
  const scrollProgress = document.getElementById('scrollProgress');
  const sectionIds = ['about', 'skills', 'projects', 'arcade', 'contact'];
  const navMap = new Map(
    sectionIds.map(id => [id, document.querySelector(`.nav-links a[href="#${id}"]`)])
  );

  function updateScroll() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    let activeId = '';
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 140) {
        activeId = id;
      }
    }
    navMap.forEach((el, id) => el?.classList.toggle('active', id === activeId));
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // 4. Role typing effect (respects reduced motion)
  const roles = [
    'An ninh mạng (Cybersecurity)',
    'Trí tuệ nhân tạo (AI / ML)',
    'Hệ thống mạng & Firewall',
    'Web & Đồ họa WebGL'
  ];
  const typedEl = document.getElementById('typedRole');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typedEl && !reducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tickRole = () => {
      const target = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typedEl.textContent = target.slice(0, charIdx);
        if (charIdx >= target.length) {
          deleting = true;
          setTimeout(tickRole, 1700);
          return;
        }
        setTimeout(tickRole, 55);
      } else {
        charIdx--;
        typedEl.textContent = target.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tickRole, 260);
          return;
        }
        setTimeout(tickRole, 32);
      }
    };
    setTimeout(tickRole, 1900);
  }

  // 5. Interactive Terminal
  const termOut = document.getElementById('terminalOutput');
  const termForm = document.getElementById('terminalForm');
  const termInput = document.getElementById('terminalInput');
  const termReset = document.getElementById('termReset');

  const COMMANDS = {
    whoami: () =>
      'Phuc Nguyen — Sinh viên CNTT | Định hướng An ninh mạng, AI & Phát triển Web.',
    skills: () =>
      [
        '<strong>[Security]</strong> Email Malware Scan, VPN, Proxy, Firewall (Windows/Ubuntu)',
        '<strong>[AI / ML]</strong>  Python, Machine Learning, Random Forest',
        '<strong>[Web]</strong>      HTML5, CSS3, JS ES6+, Canvas 2D, WebGL Shaders, Web Audio'
      ].join('\n'),
    projects: () =>
      [
        '1. Gmail Scan — Web quét mã độc trong email',
        '2. AI House Price Predictor — Random Forest ML',
        '3. VPN Lab Series — VPN, Proxy & Firewall Labs',
        '4. Arcade Collection — <a href="games/index.html">12 Game HTML5/WebGL</a>'
      ].join('\n'),
    games: () =>
      '12 Game đa nền tảng: Luminal Drift, Aether Bastion, Solaris Odyssey, Chrono Alchemist, Koi & Lanterns, Dead Bastion 3D, Cyber Breaker DX, Obsidian Spire, Orbit Slingshot, Starlight Beat, Prism Serpent, Iron Slug: Outpost → <a href="games/index.html">Mở Game Hub</a>',
    github: () =>
      'GitHub Profile → <a href="https://github.com/nguyenthaiphuc" target="_blank" rel="noopener noreferrer">github.com/nguyenthaiphuc</a>',
    help: () =>
      'Các lệnh hỗ trợ: <strong>whoami</strong>, <strong>skills</strong>, <strong>projects</strong>, <strong>games</strong>, <strong>github</strong>, <strong>clear</strong>'
  };

  function appendTerm(cmd, htmlText) {
    if (!termOut) return;
    if (cmd) {
      const cmdLine = document.createElement('div');
      cmdLine.className = 'term-line term-cmd';
      cmdLine.textContent = `$> ${cmd}`;
      termOut.appendChild(cmdLine);
    }
    if (htmlText) {
      const outLine = document.createElement('div');
      outLine.className = 'term-line term-out';
      outLine.innerHTML = htmlText;
      termOut.appendChild(outLine);
    }
    termOut.scrollTop = termOut.scrollHeight;
  }

  function initTerminal() {
    if (!termOut) return;
    termOut.innerHTML = '';
    appendTerm('whoami', COMMANDS.whoami());
    appendTerm('projects', COMMANDS.projects());
  }

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      termOut.innerHTML = '';
      return;
    }
    const handler = COMMANDS[cmd];
    if (handler) {
      appendTerm(cmd, handler());
    } else {
      appendTerm(cmd, `Không tìm thấy lệnh "${cmd.replace(/[<>&"]/g, '')}". Gõ <strong>help</strong> để xem danh sách lệnh.`);
    }
  }

  initTerminal();
  termReset?.addEventListener('click', initTerminal);
  document.querySelectorAll('.cmd-chip').forEach(btn => {
    btn.addEventListener('click', () => runCommand(btn.dataset.cmd || ''));
  });
  termForm?.addEventListener('submit', e => {
    e.preventDefault();
    runCommand(termInput.value);
    termInput.value = '';
  });

  // 6. Project category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      projectCards.forEach(card => {
        const cats = (card.dataset.category || '').split(/\s+/);
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 7. Arcade mini-cards with live localStorage scores
  const ARCADE_GAMES = [
    {
      file: 'games/01-luminal-drift.html',
      title: 'Luminal Drift',
      sub: 'Lướt giữa cực quang · Canvas 2D',
      style: 'Parallax',
      bestKey: 'luminal_drift_best_v1',
      label: 'Kỷ lục'
    },
    {
      file: 'games/02-aether-bastion.html',
      title: 'Aether Bastion',
      sub: 'Đấu trường vector co giãn',
      style: 'Cyber-Grid',
      bestKey: 'aether_bastion_best_v1',
      label: 'Kỷ lục'
    },
    {
      file: 'games/03-solaris-odyssey.html',
      title: 'Solaris Odyssey',
      sub: 'Đua phi cơ hẻm núi Synthwave',
      style: 'WebGL 3D',
      bestKey: 'solaris_odyssey_best_v1',
      label: 'Kỷ lục'
    },
    {
      file: 'games/04-chrono-alchemist.html',
      title: 'Chrono Alchemist',
      sub: 'Ghép ngọc giả kim đấu Boss',
      style: 'RPG Puzzle',
      bestKey: 'chrono_alchemist_best_v1',
      label: 'Kỷ lục'
    },
    {
      file: 'games/05-koi-lanterns.html',
      title: 'Koi & Lanterns',
      sub: 'Hồ sen thủy mặc & Thiền Tịnh',
      style: 'Sumi-e',
      bestKey: 'koi_lanterns_best_v1',
      label: 'Kỷ lục'
    },
    {
      file: 'games/06-dead-bastion.html',
      title: 'Dead Bastion 3D',
      sub: 'Sinh tồn giải phóng thành phố',
      style: '3D Shadows',
      bestKey: 'dead_bastion_best_v1',
      label: 'Diệt'
    },
    {
      file: 'games/07-neon-cyber-breaker.html',
      title: 'Cyber Breaker DX',
      sub: 'Phá gạch Plasma & Boss Lõi',
      style: 'Prism Arcade',
      bestKey: 'cyber_breaker_best_v1',
      label: 'Kỷ lục'
    },
    {
      file: 'games/08-obsidian-tower.html',
      title: 'Obsidian Spire',
      sub: 'Thủ thành 4 tháp ma pháp',
      style: 'Tactical TD',
      bestKey: 'obsidian_spire_best_v1',
      label: 'Kỷ lục'
    },
    {
      file: 'games/09-orbit-slingshot.html',
      title: 'Orbit Slingshot',
      sub: 'Bắn quỹ đạo lực hấp dẫn',
      style: 'Gravity Puzzle',
      bestKey: 'orbit_slingshot_best_v1',
      label: 'Kỷ lục'
    },
    {
      file: 'games/10-starlight-rhythm.html',
      title: 'Starlight Beat',
      sub: 'Nhịp điệu 4 làn đa điểm',
      style: 'Rhythm Synth',
      bestKey: 'starlight_beat_best_v1',
      label: 'Kỷ lục'
    },
    {
      file: 'games/11-verdant-snake-3d.html',
      title: 'Prism Serpent',
      sub: 'Rắn săn ngọc Roguelite 360°',
      style: 'Roguelite Arena',
      bestKey: 'prism_serpent_best_v1',
      label: 'Kỷ lục'
    },
    {
      file: 'games/12-iron-slug-outpost.html',
      title: 'Iron Slug: Outpost',
      sub: '2D Run & Gun Chibi kiểu Metal Slug',
      style: 'Run & Gun',
      bestKey: 'iron_slug_outpost_best_v1',
      label: 'Kỷ lục'
    }
  ];

  const miniGrid = document.getElementById('miniGamesGrid');
  if (miniGrid) {
    miniGrid.innerHTML = ARCADE_GAMES.map(g => {
      const best = parseInt(localStorage.getItem(g.bestKey) || '0', 10);
      return `
        <a href="${g.file}" class="mini-game">
          <div class="mg-top">
            <span class="mg-style">${g.style}</span>
            <span class="mg-best">${g.label}: ${best.toLocaleString('vi-VN')}</span>
          </div>
          <div>
            <div class="mg-title">${g.title}</div>
            <div class="mg-sub">${g.sub}</div>
          </div>
          <span class="mg-play">Chơi ngay →</span>
        </a>
      `;
    }).join('');
  }

  // 8. Toast & Copy button
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || '';
      try {
        await navigator.clipboard.writeText(text);
        showToast('Đã sao chép liên kết GitHub!');
      } catch {
        showToast(text);
      }
    });
  });

  // 9. Contact form validation & feedback
  const contactForm = document.getElementById('contactForm');
  const statusEl = document.getElementById('status');
  const msgEl = document.getElementById('senderMsg');
  const charCount = document.getElementById('charCount');

  msgEl?.addEventListener('input', () => {
    if (charCount) charCount.textContent = `${msgEl.value.length} / 500`;
  });

  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('senderName')?.value.trim() || '';
    const email = document.getElementById('senderEmail')?.value.trim() || '';
    const msg = msgEl?.value.trim() || '';

    if (!name || !email || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusEl.textContent = 'Vui lòng điền đầy đủ tên, email hợp lệ và nội dung.';
      statusEl.className = 'form-status err';
      return;
    }

    statusEl.textContent = `Cảm ơn ${name}! Tin nhắn đã được ghi nhận (chế độ demo tĩnh trên GitHub Pages).`;
    statusEl.className = 'form-status ok';
    showToast('Đã gửi lời nhắn (demo)!');
    contactForm.reset();
    if (charCount) charCount.textContent = '0 / 500';
  });

  // 10. Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(el => obs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // 11. Subtle network-node Canvas background
  const canvas = document.getElementById('bgCanvas');
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    const nodes = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00028,
      r: 1.2 + Math.random() * 1.5
    }));

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', resize);
    resize();

    let rafId = 0;
    const draw = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, W, H);
        const isLight = html.getAttribute('data-theme') === 'light';
        const dotColor = isLight ? 'rgba(0, 102, 255, 0.38)' : 'rgba(111, 247, 232, 0.45)';
        const lineRgb = isLight ? '8, 145, 178' : '75, 163, 255';

        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          a.x = (a.x + a.vx + 1) % 1;
          a.y = (a.y + a.vy + 1) % 1;
          const ax = a.x * W;
          const ay = a.y * H;

          ctx.fillStyle = dotColor;
          ctx.beginPath();
          ctx.arc(ax, ay, a.r, 0, Math.PI * 2);
          ctx.fill();

          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = ax - b.x * W;
            const dy = ay - b.y * H;
            const dist = Math.hypot(dx, dy);
            if (dist < 145) {
              ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / 145) * 0.16})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(ax, ay);
              ctx.lineTo(b.x * W, b.y * H);
              ctx.stroke();
            }
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);
    window.addEventListener('beforeunload', () => cancelAnimationFrame(rafId));
  }
})();
