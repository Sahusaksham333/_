(function () {
      const cfg = window.PORTFOLIO_CONFIG;
      const htmlEl = document.documentElement;
      const btnLight = document.getElementById('btnLightTheme');
      const btnDark = document.getElementById('btnDarkTheme');
      const mobileToggle = document.getElementById('mobileMenuToggle');
      const mobileMenu = document.getElementById('mobileMenu');
      const backToTopBtn = document.getElementById('backToTopBtn');
      const toastEl = document.getElementById('inexaToast');
      let toastTimer = null;

      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
      }

      function refreshIcons() {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons();
        }
      }

      /* 1. Persistent Light / Dark Theme */
      function setTheme(mode, notify) {
        const next = mode === 'dark' ? 'dark' : 'light';
        htmlEl.setAttribute('data-theme', next);
        try { localStorage.setItem('inexa_v2_theme', next); } catch (e) {}
        btnLight.classList.toggle('active', next === 'light');
        btnDark.classList.toggle('active', next === 'dark');
        if (notify) showToast(next === 'dark' ? 'Dark Mode enabled (#1c1e19)' : 'Light Mode enabled (#f0f4e9)');
      }

      (function initTheme() {
        let saved = null;
        try { saved = localStorage.getItem('inexa_v2_theme'); } catch (e) {}
        if (saved === 'dark' || saved === 'light') {
          setTheme(saved, false);
        } else {
          const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
          setTheme(prefersDark ? 'dark' : 'light', false);
        }
      })();

      btnLight.addEventListener('click', () => setTheme('light', true));
      btnDark.addEventListener('click', () => setTheme('dark', true));

      /* 2. Mobile Navigation */
      mobileToggle.addEventListener('click', () => {
        const open = mobileMenu.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', String(open));
      });
      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          mobileToggle.setAttribute('aria-expanded', 'false');
        });
      });

      /* 3. Render Technical Expertise */
      const expertiseGrid = document.getElementById('expertiseGrid');
      const expertiseFilterBar = document.getElementById('expertiseFilterBar');

      function renderExpertise(filterId) {
        const items = filterId === 'all'
          ? cfg.expertise
          : cfg.expertise.filter((e) => e.id === filterId);

        expertiseGrid.innerHTML = items.map((cat, idx) => `
          <div class="${items.length === 1 ? 'col-12' : 'col-md-6'} stagger-item" style="--stagger-delay:${idx * 75}ms;">
            <article class="inexa-card">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="inexa-icon-box"><i data-lucide="${cat.icon}" style="width:22px;height:22px;"></i></div>
                <span class="inexa-num">${cat.num}</span>
              </div>
              <h3 class="h5 mb-3">${cat.title}</h3>
              <div class="d-flex flex-wrap gap-2">
                ${cat.skills.map((s) => `<span class="inexa-chip">${s}</span>`).join('')}
              </div>
            </article>
          </div>
        `).join('');
        refreshIcons();
        observeAnimatedNodes();
      }

      expertiseFilterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-exp]');
        if (!btn) return;
        expertiseFilterBar.querySelectorAll('.inexa-filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderExpertise(btn.getAttribute('data-exp'));
      });

      /* 4. Render Featured Projects & Modal */
      const projectsGrid = document.getElementById('projectsGrid');
      const projectFilterBar = document.getElementById('projectFilterBar');
      const modal = document.getElementById('projectModal');
      const modalCloseBtn = document.getElementById('modalCloseBtn');

      function renderProjects(filterKey) {
        const list = filterKey === 'all'
          ? cfg.projects
          : cfg.projects.filter((p) => p.filterTags.includes(filterKey));

        projectsGrid.innerHTML = list.map((p, idx) => {
          const liveBtn = p.liveUrl
            ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-inexa-primary btn-inexa-sm">Live Demo &nearr;</a>`
            : '';
          const ghBtn = p.githubUrl
            ? `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-inexa-outline btn-inexa-sm">GitHub</a>`
            : '';
          return `
            <div class="col-lg-6 stagger-item" style="--stagger-delay:${idx * 85}ms;">
              <article class="inexa-card d-flex flex-column justify-content-between">
                <div>
                  <div class="project-visual-header">
                    <span class="inexa-cat-pill">${p.category}</span>
                    <span class="project-status-badge">${p.status}</span>
                  </div>
                  <h3 class="h4 mb-2">${p.title}</h3>
                  <p class="mb-3">${p.summary}</p>
                  <div class="d-flex flex-wrap gap-2 mb-4">
                    ${p.tech.map((t) => `<span class="inexa-chip">${t}</span>`).join('')}
                  </div>
                </div>
                <div class="d-flex flex-wrap gap-2 pt-3 border-top" style="border-color:var(--inexa-border) !important;">
                  <button type="button" class="btn-inexa-outline btn-inexa-sm" data-open-project="${p.id}">View Project</button>
                  ${liveBtn}
                  ${ghBtn}
                </div>
              </article>
            </div>
          `;
        }).join('');
        observeAnimatedNodes();
      }

      projectFilterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-proj]');
        if (!btn) return;
        projectFilterBar.querySelectorAll('.inexa-filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderProjects(btn.getAttribute('data-proj'));
      });

      function openProjectModal(id) {
        const p = cfg.projects.find((item) => item.id === id);
        if (!p) return;
        document.getElementById('modalCategory').textContent = p.category;
        document.getElementById('modalTitle').textContent = p.title;
        document.getElementById('modalStatus').textContent = p.status;
        document.getElementById('modalDescription').textContent = p.summary;
        document.getElementById('modalHighlights').innerHTML = p.highlights.map((h) => `<li class="mb-2">${h}</li>`).join('');
        document.getElementById('modalTech').innerHTML = p.tech.map((t) => `<span class="inexa-chip">${t}</span>`).join('');
        const actions = [];
        if (p.liveUrl) actions.push(`<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-inexa-primary btn-inexa-sm">Open Live Site &nearr;</a>`);
        if (p.githubUrl) actions.push(`<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-inexa-outline btn-inexa-sm">View Repository</a>`);
        if (!actions.length) actions.push(`<a href="${cfg.profile.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-inexa-outline btn-inexa-sm">GitHub Profile (@${cfg.profile.githubUsername})</a>`);
        document.getElementById('modalActions').innerHTML = actions.join('');
        modal.classList.add('open');
      }

      function closeProjectModal() { modal.classList.remove('open'); }

      projectsGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-open-project]');
        if (btn) openProjectModal(btn.getAttribute('data-open-project'));
      });
      modalCloseBtn.addEventListener('click', closeProjectModal);
      modal.addEventListener('click', (e) => { if (e.target === modal) closeProjectModal(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeProjectModal(); });

      /* 5. Render Education, Experience & Interests */
      document.getElementById('educationTimeline').innerHTML = cfg.education.map((ed) => `
        <div class="inexa-timeline-item">
          <span class="timeline-period">${ed.period}</span>
          <h4 class="h5 mb-1">${ed.title}</h4>
          <div class="fw-semibold mb-1" style="color:var(--inexa-heading);font-size:0.92rem;">${ed.org}</div>
          ${ed.detail ? `<p class="mb-0 small">${ed.detail}</p>` : ''}
        </div>
      `).join('');

      document.getElementById('experienceTimeline').innerHTML = cfg.experience.map((ex) => `
        <div class="inexa-timeline-item">
          <span class="timeline-period">${ex.period}</span>
          <h4 class="h5 mb-1">${ex.title}</h4>
          <div class="fw-semibold mb-1" style="color:var(--inexa-heading);font-size:0.92rem;">${ex.org}</div>
          <p class="mb-0 small">${ex.detail}</p>
        </div>
      `).join('');

      document.getElementById('interestsGrid').innerHTML = cfg.interests.map((item, idx) => `
        <div class="col-md-6 col-lg-3 stagger-item" style="--stagger-delay:${idx * 60}ms;">
          <article class="inexa-card">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div class="inexa-icon-box"><i data-lucide="${item.icon}" style="width:20px;height:20px;"></i></div>
              <span class="inexa-num">${item.num}</span>
            </div>
            <h3 class="h6 mb-2">${item.title}</h3>
            <p class="small mb-0">${item.desc}</p>
          </article>
        </div>
      `).join('');

      /* 6. GitHub Activity (Live Public API with Graceful Static Fallback) */
      const ghContainer = document.getElementById('githubActivityContainer');

      function renderGitHubFallback() {
        ghContainer.innerHTML = `
          <div class="inexa-card">
            <div class="row align-items-center g-4">
              <div class="col-lg-8">
                <span class="inexa-cat-pill mb-2">GitHub Profile</span>
                <h3 class="h4 mb-2">github.com/${cfg.profile.githubUsername}</h3>
                <p class="mb-0">Live GitHub API data is currently unavailable or rate-limited in this browser session. Visit my GitHub profile directly to inspect repositories, commit history, and the open-source RiseAhead codebase.</p>
              </div>
              <div class="col-lg-4 d-flex flex-wrap gap-2 justify-content-lg-end">
                <a href="${cfg.profile.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-inexa-primary btn-inexa-sm">Open GitHub Profile &nearr;</a>
                <a href="https://github.com/Sahusaksham333/RiseAhead-Pattern-Wise-DSA-Mastery" target="_blank" rel="noopener noreferrer" class="btn-inexa-outline btn-inexa-sm">RiseAhead Repo</a>
              </div>
            </div>
          </div>
        `;
      }

      async function loadGitHubActivity() {
        try {
          const [userRes, reposRes] = await Promise.all([
            fetch(`https://api.github.com/users/${cfg.profile.githubUsername}`),
            fetch(`https://api.github.com/users/${cfg.profile.githubUsername}/repos?sort=updated&per_page=6`)
          ]);
          if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API rate-limited');
          const user = await userRes.json();
          const repos = await reposRes.json();
          if (!Array.isArray(repos)) throw new Error('Invalid repo list');

          const repoCards = repos.slice(0, 6).map((r) => `
            <div class="col-md-6 col-lg-4">
              <a href="${r.html_url}" target="_blank" rel="noopener noreferrer" class="gh-repo-card">
                <div>
                  <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <h4 class="h6 mb-0 text-break">${r.name}</h4>
                    <i data-lucide="arrow-up-right" style="width:15px;height:15px;flex-shrink:0;color:var(--inexa-accent-text);"></i>
                  </div>
                  <p class="small mb-3">${r.description || 'Open-source repository on GitHub.'}</p>
                </div>
                <div class="d-flex align-items-center justify-content-between small">
                  <span class="inexa-chip" style="padding:3px 9px;font-size:0.76rem;">${r.language || 'Code'}</span>
                  <span>Updated ${new Date(r.updated_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                </div>
              </a>
            </div>
          `).join('');

          ghContainer.innerHTML = `
            <div class="inexa-card mb-4">
              <div class="row align-items-center g-3">
                <div class="col-md-7">
                  <span class="inexa-cat-pill mb-2">Live GitHub Profile</span>
                  <h3 class="h4 mb-1">${user.name || cfg.profile.name} (@${user.login})</h3>
                  <p class="mb-0 small">${user.bio || 'AI Engineer, Data Scientist & Agentic AI Developer.'}</p>
                </div>
                <div class="col-md-5 d-flex flex-wrap gap-3 justify-content-md-end">
                  <div class="px-3 py-2 rounded-3" style="background:var(--inexa-secondary);border:1px solid var(--inexa-border);">
                    <div class="fw-bold fs-5" style="color:var(--inexa-heading);">${user.public_repos}</div>
                    <div class="small">Public Repos</div>
                  </div>
                  <div class="px-3 py-2 rounded-3" style="background:var(--inexa-secondary);border:1px solid var(--inexa-border);">
                    <div class="fw-bold fs-5" style="color:var(--inexa-heading);">${user.followers}</div>
                    <div class="small">Followers</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="row g-3">${repoCards}</div>
          `;
          refreshIcons();
        } catch (err) {
          renderGitHubFallback();
        }
      }

      /* 7. Copy Utility & Honest Contact Form Validation */
      function copyText(str) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          return navigator.clipboard.writeText(str).catch(() => fallbackCopy(str));
        }
        return Promise.resolve(fallbackCopy(str));
      }

      function fallbackCopy(str) {
        const ta = document.createElement('textarea');
        ta.value = str;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
      }

      document.getElementById('copyEmailBtn').addEventListener('click', () => {
        copyText(cfg.profile.email).then(() => showToast(`Copied ${cfg.profile.email}`));
      });

      const contactForm = document.getElementById('contactForm');
      const formNotice = document.getElementById('formNotice');
      const formNoticeText = document.getElementById('formNoticeText');
      const openMailtoLink = document.getElementById('openMailtoLink');
      const copyPreparedMsgBtn = document.getElementById('copyPreparedMsgBtn');
      let preparedPlainText = '';

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameEl = document.getElementById('inputName');
        const emailEl = document.getElementById('inputEmail');
        const subjEl = document.getElementById('inputSubject');
        const msgEl = document.getElementById('inputMessage');

        const checks = [
          [nameEl, document.getElementById('errName'), nameEl.value.trim().length >= 2],
          [emailEl, document.getElementById('errEmail'), /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())],
          [subjEl, document.getElementById('errSubject'), subjEl.value.trim().length >= 3],
          [msgEl, document.getElementById('errMessage'), msgEl.value.trim().length >= 10]
        ];

        let valid = true;
        checks.forEach(([input, err, ok]) => {
          input.classList.toggle('is-invalid', !ok);
          err.classList.toggle('show', !ok);
          if (!ok) valid = false;
        });

        if (!valid) {
          showToast('Please fix the highlighted form fields.');
          return;
        }

        const name = nameEl.value.trim();
        const email = emailEl.value.trim();
        const subject = subjEl.value.trim();
        const message = msgEl.value.trim();

        preparedPlainText = `To: ${cfg.profile.email}\nSubject: ${subject}\n\nHi Saksham,\n\n${message}\n\nBest regards,\n${name} (${email})`;
        openMailtoLink.href = `mailto:${cfg.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Saksham,\n\n${message}\n\nBest regards,\n${name} (${email})`)}`;
        formNoticeText.textContent = 'Message validated. Because this is a static portfolio with no backend server, no email was sent automatically — use one of the buttons below to send or copy your message.';
        formNotice.classList.add('show');
        showToast('Message validated and ready to send.');
      });

      copyPreparedMsgBtn.addEventListener('click', () => {
        if (!preparedPlainText) return;
        copyText(preparedPlainText).then(() => showToast('Formatted message copied to clipboard.'));
      });

      /* 8. Scrollspy, Back-to-Top & Scroll Reveal */
      const desktopNavLinks = Array.from(document.querySelectorAll('#desktopNavList .inexa-nav-link'));
      const navSections = desktopNavLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

      const scrollProgressBar = document.getElementById('scrollProgressBar');
      const watermarks = Array.from(document.querySelectorAll('.section-watermark'));
      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      window.addEventListener('scroll', () => {
        const y = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgressBar && maxScroll > 0) {
          scrollProgressBar.style.width = Math.min(100, (y / maxScroll) * 100) + '%';
        }
        backToTopBtn.classList.toggle('visible', y > 380);
        let activeId = 'home';
        for (const sec of navSections) {
          if (sec.offsetTop <= y + 140) activeId = sec.id;
        }
        desktopNavLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + activeId));

        if (!prefersReducedMotion) {
          watermarks.forEach((wm) => {
            const rect = wm.parentElement.getBoundingClientRect();
            const shift = Math.max(-28, Math.min(28, (rect.top - window.innerHeight * 0.5) * 0.06));
            wm.style.transform = `translate3d(${shift}px, 0, 0)`;
          });
        }
      }, { passive: true });

      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      let revealObserver = null;
      function observeAnimatedNodes() {
        const targets = document.querySelectorAll('.reveal:not(.in-view), .stagger-item:not(.in-view)');
        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
          targets.forEach((el) => el.classList.add('in-view'));
          return;
        }
        if (!revealObserver) {
          revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                revealObserver.unobserve(entry.target);
              }
            });
          }, { threshold: 0.10 });
        }
        targets.forEach((el) => revealObserver.observe(el));
      }

      /* Interactive 3D Micro-Tilt, Spotlight & Magnetic Buttons (Desktop Only) */
      (function initMicroInteractions() {
        const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
        if (isCoarse || prefersReducedMotion) return;

        document.addEventListener('mousemove', (e) => {
          const card = e.target && e.target.closest('.inexa-card');
          if (card) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mx', `${x}px`);
            card.style.setProperty('--my', `${y}px`);
            const rx = ((y / rect.height) - 0.5) * -4;
            const ry = ((x / rect.width) - 0.5) * 4;
            card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
          }
        }, { passive: true });

        document.addEventListener('mouseout', (e) => {
          const card = e.target && e.target.closest('.inexa-card');
          if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
            card.style.transform = '';
          }
        });

        document.querySelectorAll('.btn-inexa-primary, .btn-inexa-outline').forEach((btn) => {
          btn.addEventListener('mousemove', (e) => {
            const r = btn.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
            const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
            btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
          });
          btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
          });
        });
      })();

      /* 9. Inexa Animated Trailing Cursor Circle (Desktop Only) */
      (function initCustomCursor() {
        const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (isCoarse || reduced) return;

        const ring = document.getElementById('inexaCursorRing');
        const dot = document.getElementById('inexaCursorDot');
        if (!ring || !dot) return;

        let mouseX = -100;
        let mouseY = -100;
        let ringX = -100;
        let ringY = -100;
        let rafId = null;
        let active = false;

        function animateCursor() {
          ringX += (mouseX - ringX) * 0.16;
          ringY += (mouseY - ringY) * 0.16;
          dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
          ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
          rafId = requestAnimationFrame(animateCursor);
        }

        document.addEventListener('mousemove', (e) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
          if (!active) {
            active = true;
            ringX = mouseX;
            ringY = mouseY;
            dot.classList.add('visible');
            ring.classList.add('visible');
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(animateCursor);
          }
          const interactive = e.target && e.target.closest('a, button, .inexa-card, .gh-repo-card, .hero-circle-orbit, input, textarea');
          ring.classList.toggle('is-hover', Boolean(interactive));
          dot.classList.toggle('is-hover', Boolean(interactive));
        }, { passive: true });

        document.addEventListener('mousedown', () => ring.classList.add('is-pressed'));
        document.addEventListener('mouseup', () => ring.classList.remove('is-pressed'));
        document.addEventListener('mouseleave', () => {
          dot.classList.remove('visible');
          ring.classList.remove('visible');
        });
        document.addEventListener('mouseenter', () => {
          if (active) {
            dot.classList.add('visible');
            ring.classList.add('visible');
          }
        });
      })();

      /* Initial Render */
      renderExpertise('all');
      renderProjects('all');
      observeAnimatedNodes();
      loadGitHubActivity();
      refreshIcons();
    })();
