/**
 * MAIN RENDERER & INTERACTIVITY — ARYZAM CYBERPIXEL 2077 PORTFOLIO
 */

(function () {
  const data = window.ARYZAM_DATA;
  const sfx = window.CyberSFX;

  if (!data) return;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2200);
  }

  function copyText(value, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(value)
        .then(function () {
          sfx.confirm();
          showToast('[ COPIED ' + label + ' ]');
        })
        .catch(function () {
          showToast('[ COPY FAILED — SELECT MANUALLY ]');
        });
    } else {
      showToast('[ CLIPBOARD UNAVAILABLE ]');
    }
  }

  function renderIdentity() {
    const rolesEl = document.getElementById('hero-roles');
    if (rolesEl) {
      rolesEl.innerHTML = data.identity.roles
        .map(function (r) {
          return '<span class="role-pill">' + escapeHtml(r) + '</span>';
        })
        .join('');
    }

    const avatarEl = document.getElementById('hero-avatar');
    if (avatarEl) {
      avatarEl.src = data.identity.avatarPath;
      avatarEl.alt = data.identity.name + ' pixel art cyberpunk avatar';
    }

    const redactedEl = document.getElementById('hero-redacted');
    if (redactedEl) {
      redactedEl.innerHTML = data.identity.redactedIdentifiers
        .map(function (item) {
          return (
            '<div class="redacted-row">' +
            '  <span class="redacted-label">' + escapeHtml(item.label) + '</span>' +
            '  <span class="redacted-value" title="' + escapeHtml(item.tag) + '">' + escapeHtml(item.masked) + '</span>' +
            '</div>'
          );
        })
        .join('');
    }
  }

  function renderAbout() {
    const bodyEl = document.getElementById('about-body');
    if (bodyEl) {
      bodyEl.innerHTML =
        '<p class="manifesto-quote">' + escapeHtml(data.summary.headline) + '</p>' +
        data.summary.paragraphs
          .map(function (p) {
            return '<p>' + escapeHtml(p) + '</p>';
          })
          .join('');
    }

    const statsEl = document.getElementById('about-stats');
    if (statsEl) {
      statsEl.innerHTML = data.summary.stats
        .map(function (s) {
          return (
            '<div class="stat-box">' +
            '  <span class="stat-label">' + escapeHtml(s.label) + '</span>' +
            '  <span class="stat-value">' + escapeHtml(s.value) + '</span>' +
            '</div>'
          );
        })
        .join('');
    }
  }

  function renderVideoSection() {
    const videoEl = document.getElementById('story-video');
    if (videoEl) {
      videoEl.src = data.videoStory.file;
    }

    const captionEl = document.getElementById('video-caption');
    if (captionEl) {
      captionEl.textContent = data.videoStory.caption;
    }

    const listEl = document.getElementById('video-highlights');
    if (listEl) {
      listEl.innerHTML = data.videoStory.highlights
        .map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        })
        .join('');
    }

    const playBtn = document.getElementById('btn-video-play');
    const muteBtn = document.getElementById('btn-video-mute');
    const restartBtn = document.getElementById('btn-video-restart');

    if (videoEl && playBtn && muteBtn && restartBtn) {
      function syncLabels() {
        playBtn.textContent = videoEl.paused ? '[ PLAY ]' : '[ PAUSE ]';
        muteBtn.textContent = videoEl.muted ? '[ UNMUTE ]' : '[ MUTE ]';
      }

      playBtn.addEventListener('click', function () {
        sfx.click();
        if (videoEl.paused) {
          videoEl.play().catch(function () {});
        } else {
          videoEl.pause();
        }
        syncLabels();
      });

      muteBtn.addEventListener('click', function () {
        sfx.click();
        videoEl.muted = !videoEl.muted;
        syncLabels();
      });

      restartBtn.addEventListener('click', function () {
        sfx.confirm();
        videoEl.currentTime = 0;
        videoEl.play().catch(function () {});
        syncLabels();
      });

      videoEl.addEventListener('play', syncLabels);
      videoEl.addEventListener('pause', syncLabels);
      videoEl.addEventListener('volumechange', syncLabels);
      syncLabels();
    }
  }

  function renderSkillList(targetId, items, useYellow) {
    const container = document.getElementById(targetId);
    if (!container) return;

    container.innerHTML = items
      .map(function (skill) {
        const filledCount = Math.round(skill.level / 10);
        let bars = '';
        for (let i = 1; i <= 10; i++) {
          const isFilled = i <= filledCount;
          bars +=
            '<span class="pixel-bar-seg' +
            (isFilled ? ' filled' + (useYellow ? ' yellow' : '') : '') +
            '"></span>';
        }
        return (
          '<div class="skill-item">' +
          '  <div class="skill-item-top">' +
          '    <span class="skill-name">' + escapeHtml(skill.name) + '</span>' +
          '    <span class="skill-tag">' + escapeHtml(skill.tag) + '</span>' +
          '  </div>' +
          '  <div class="pixel-bar" aria-label="' + escapeHtml(skill.name) + ' ' + skill.level + '%">' +
          bars +
          '  </div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderExperience() {
    const container = document.getElementById('experience-list');
    if (!container) return;

    container.innerHTML = data.experience
      .map(function (gig) {
        return (
          '<article class="pixel-panel pixel-panel--cyan">' +
          '  <div class="gig-header">' +
          '    <div>' +
          '      <span class="gig-id">' + escapeHtml(gig.id) + ' // MISSION_RECORD</span>' +
          '      <h3 class="gig-role">' + escapeHtml(gig.role) + '</h3>' +
          '      <div class="gig-company">' + escapeHtml(gig.company) + '</div>' +
          '    </div>' +
          '    <div class="gig-meta">' +
          '      <span class="gig-status">' + escapeHtml(gig.status) + '</span>' +
          '      <div>' + escapeHtml(gig.period) + ' (' + escapeHtml(gig.duration) + ')</div>' +
          '      <div>' + escapeHtml(gig.location) + '</div>' +
          '    </div>' +
          '  </div>' +
          '  <ul class="gig-bullets">' +
          gig.bullets
            .map(function (b) {
              return '<li>' + escapeHtml(b) + '</li>';
            })
            .join('') +
          '  </ul>' +
          '  <div class="tag-row">' +
          gig.tags
            .map(function (t) {
              return '<span class="pixel-chip">' + escapeHtml(t) + '</span>';
            })
            .join('') +
          '  </div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderEducation() {
    const container = document.getElementById('education-list');
    if (!container) return;

    container.innerHTML = data.education
      .map(function (edu) {
        return (
          '<article class="pixel-panel pixel-panel--yellow">' +
          '  <span class="edu-badge">' + escapeHtml(edu.badge) + '</span>' +
          '  <h3 class="edu-degree">' + escapeHtml(edu.degree) + '</h3>' +
          '  <p class="edu-school">' + escapeHtml(edu.institution) + '</p>' +
          '  <p class="edu-period">' + escapeHtml(edu.period) + '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  function buildProjectMediaHtml(proj) {
    if (!proj.image) {
      return (
        '<div class="empty-slot-screen">' +
        '  <span>[ ' + escapeHtml(proj.id) + ' ]</span>' +
        '  <span>CARTRIDGE_BAY_EMPTY</span>' +
        '</div>'
      );
    }

    if (proj.playableUrl) {
      return (
        '<div class="project-stage-col">' +
        '  <div class="project-stage" data-state="idle" data-game-url="' +
        escapeHtml(proj.playableUrl) +
        '" role="button" tabindex="0" aria-label="Click cover image to play ' +
        escapeHtml(proj.title) +
        '">' +
        '    <img class="pixel-img" src="' +
        escapeHtml(proj.image) +
        '" alt="' +
        escapeHtml(proj.title) +
        ' cover artwork" />' +
        (proj.isPlaceholder
          ? '    <span class="placeholder-stamp">PLACEHOLDER // CLICK TO PLAY</span>'
          : '') +
        '    <div class="stage-overlay" data-stage-idle>' +
        '      <span class="stage-play-pill">[ ▶ CLICK IMAGE TO PLAY ]</span>' +
        '      <span class="stage-subhint">800×800 HTML5 // INLINE ARCADE</span>' +
        '    </div>' +
        '    <div class="stage-overlay stage-overlay--paused" data-stage-paused hidden>' +
        '      <span class="stage-play-pill">[ ⏸ PAUSED ]</span>' +
        '      <span class="stage-subhint">CLICK TO RESUME</span>' +
        '    </div>' +
        '    <iframe class="inline-game-frame" title="' +
        escapeHtml(proj.title) +
        '" allow="fullscreen; autoplay; gamepad" hidden></iframe>' +
        '  </div>' +
        '  <div class="stage-controls">' +
        '    <button type="button" class="stage-ctrl-btn" data-stage-toggle>[ ▶ PLAY ]</button>' +
        '    <button type="button" class="stage-ctrl-btn" data-stage-restart>[ ↺ RESTART ]</button>' +
        '    <button type="button" class="stage-ctrl-btn" data-play-url="' +
        escapeHtml(proj.playableUrl) +
        '" data-play-title="' +
        escapeHtml(proj.title) +
        '">[ ⛶ EXPAND ]</button>' +
        '  </div>' +
        '</div>'
      );
    }

    return (
      '<div class="project-thumb-wrap">' +
      '  <img class="pixel-img" src="' + escapeHtml(proj.image) + '" alt="' + escapeHtml(proj.title) + ' placeholder artwork" />' +
      (proj.isPlaceholder
        ? '  <span class="placeholder-stamp">PLACEHOLDER // DROP REAL ART LATER</span>'
        : '') +
      '</div>'
    );
  }

  function setInlineStageState(stageCol, nextState) {
    const stage = stageCol.querySelector('.project-stage');
    const coverImg = stage.querySelector('img');
    const stamp = stage.querySelector('.placeholder-stamp');
    const idleOverlay = stage.querySelector('[data-stage-idle]');
    const pausedOverlay = stage.querySelector('[data-stage-paused]');
    const frame = stage.querySelector('.inline-game-frame');
    const toggleBtn = stageCol.querySelector('[data-stage-toggle]');
    const gameUrl = stage.getAttribute('data-game-url');

    if (!stage || !frame || !gameUrl) return;

    if (nextState === 'playing') {
      if (!frame.getAttribute('src') || frame.getAttribute('src') === 'about:blank') {
        frame.src = gameUrl;
      } else if (frame.contentWindow) {
        frame.contentWindow.postMessage({ type: 'CYBER_RESUME' }, '*');
      }
      if (coverImg) coverImg.hidden = true;
      if (stamp) stamp.hidden = true;
      if (idleOverlay) idleOverlay.hidden = true;
      if (pausedOverlay) pausedOverlay.hidden = true;
      frame.hidden = false;
      stage.setAttribute('data-state', 'playing');
      stage.removeAttribute('tabindex');
      if (toggleBtn) {
        toggleBtn.textContent = '[ ⏸ PAUSE ]';
        toggleBtn.classList.add('is-active');
      }
      try {
        frame.focus();
        if (frame.contentWindow) {
          frame.contentWindow.postMessage({ type: 'CYBER_FOCUS' }, '*');
        }
      } catch (e) {}
      return;
    }

    if (nextState === 'paused') {
      if (frame.contentWindow) {
        frame.contentWindow.postMessage({ type: 'CYBER_PAUSE' }, '*');
      }
      if (pausedOverlay) pausedOverlay.hidden = false;
      stage.setAttribute('data-state', 'paused');
      if (toggleBtn) {
        toggleBtn.textContent = '[ ▶ RESUME ]';
        toggleBtn.classList.remove('is-active');
      }
    }
  }

  function renderProjects() {
    const container = document.getElementById('projects-list');
    if (!container) return;

    container.innerHTML = data.projects
      .map(function (proj, index) {
        const isFeatured = index === 0;
        const mediaHtml = buildProjectMediaHtml(proj);

        const actions = [];
        if (proj.playableUrl) {
          actions.push(
            '<button type="button" class="pixel-btn" data-inline-launch>[ ▶ PLAY / PAUSE INLINE ]</button>'
          );
        }
        if (proj.downloadUrl) {
          actions.push(
            '<a class="pixel-btn pixel-btn--cyan" href="' +
              escapeHtml(proj.downloadUrl) +
              '" download>' +
              escapeHtml(proj.downloadLabel || '[ DOWNLOAD_BUILD ]') +
              '</a>'
          );
        }

        const actionsHtml = actions.length
          ? '<div class="project-actions">' + actions.join('') + '</div>'
          : '';

        const infoHtml =
          '<div>' +
          '  <span class="gig-id">' + escapeHtml(proj.id) + ' // ' + escapeHtml(proj.status) + '</span>' +
          '  <h3 class="project-title">' + escapeHtml(proj.title) + '</h3>' +
          '  <p class="project-desc">' + escapeHtml(proj.description) + '</p>' +
          '  <div class="tag-row">' +
          proj.stack
            .map(function (s) {
              return '<span class="pixel-chip">' + escapeHtml(s) + '</span>';
            })
            .join('') +
          '  </div>' +
          actionsHtml +
          '  <div class="project-note">' + escapeHtml(proj.note) + '</div>' +
          '</div>';

        return (
          '<article class="pixel-panel ' +
          (isFeatured ? 'pixel-panel--yellow project-card project-card--featured' : 'project-card') +
          '">' +
          mediaHtml +
          infoHtml +
          '</article>'
        );
      })
      .join('');

    container.querySelectorAll('.project-card').forEach(function (card) {
      const stageCol = card.querySelector('.project-stage-col');
      const stage = card.querySelector('.project-stage');
      if (!stageCol || !stage) return;

      const toggleBtn = card.querySelector('[data-stage-toggle]');
      const restartBtn = card.querySelector('[data-stage-restart]');
      const launchBtn = card.querySelector('[data-inline-launch]');
      const frame = stage.querySelector('.inline-game-frame');

      function togglePlayPause() {
        const current = stage.getAttribute('data-state');
        if (current === 'idle' || current === 'paused') {
          sfx.confirm();
          setInlineStageState(stageCol, 'playing');
        } else {
          sfx.click();
          setInlineStageState(stageCol, 'paused');
        }
      }

      stage.addEventListener('click', function () {
        const current = stage.getAttribute('data-state');
        if (current === 'idle' || current === 'paused') {
          sfx.confirm();
          setInlineStageState(stageCol, 'playing');
        }
      });

      stage.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          const current = stage.getAttribute('data-state');
          if (current === 'idle' || current === 'paused') {
            e.preventDefault();
            sfx.confirm();
            setInlineStageState(stageCol, 'playing');
          }
        }
      });

      if (toggleBtn) {
        toggleBtn.addEventListener('click', togglePlayPause);
      }

      if (launchBtn) {
        launchBtn.addEventListener('click', togglePlayPause);
      }

      if (restartBtn && frame) {
        restartBtn.addEventListener('click', function () {
          sfx.confirm();
          const url = stage.getAttribute('data-game-url');
          frame.src = url;
          setInlineStageState(stageCol, 'playing');
          showToast('[ ROM REBOOTED ]');
        });
      }
    });

    container.querySelectorAll('[data-play-url]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const card = btn.closest('.project-card');
        if (card) {
          const stageCol = card.querySelector('.project-stage-col');
          const stage = card.querySelector('.project-stage');
          if (stageCol && stage && stage.getAttribute('data-state') === 'playing') {
            setInlineStageState(stageCol, 'paused');
          }
        }
        openArcadeModal(
          btn.getAttribute('data-play-url'),
          btn.getAttribute('data-play-title')
        );
      });
    });
  }

  function openArcadeModal(url, title) {
    const modal = document.getElementById('arcade-modal');
    const frame = document.getElementById('arcade-frame');
    const titleEl = document.getElementById('arcade-modal-title');
    if (!modal || !frame || !url) return;

    sfx.confirm();
    if (titleEl) {
      titleEl.textContent = title || 'CYBERDECK ARCADE // ROM_EXEC';
    }
    frame.src = url;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeArcadeModal() {
    const modal = document.getElementById('arcade-modal');
    const frame = document.getElementById('arcade-frame');
    if (!modal || modal.hidden) return;

    sfx.click();
    modal.hidden = true;
    if (frame) {
      frame.src = 'about:blank';
    }
    document.body.style.overflow = '';
  }

  function setupArcadeModal() {
    const modal = document.getElementById('arcade-modal');
    const closeBtn = document.getElementById('btn-arcade-close');
    const fsBtn = document.getElementById('btn-arcade-fullscreen');
    const stage = document.querySelector('.arcade-stage');

    if (closeBtn) {
      closeBtn.addEventListener('click', closeArcadeModal);
    }

    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) {
          closeArcadeModal();
        }
      });
    }

    if (fsBtn && stage) {
      fsBtn.addEventListener('click', function () {
        sfx.click();
        if (stage.requestFullscreen) {
          stage.requestFullscreen().catch(function () {});
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeArcadeModal();
      }
    });
  }

  function renderContact() {
    const copyEmailBtn = document.getElementById('btn-copy-email');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', function () {
        copyText(data.contact.email, 'EMAIL');
      });
    }

    const copyLinkedinBtn = document.getElementById('btn-copy-linkedin');
    if (copyLinkedinBtn) {
      copyLinkedinBtn.addEventListener('click', function () {
        copyText(data.contact.linkedinUrl, 'LINKEDIN');
      });
    }

    const redactedBox = document.getElementById('contact-redacted');
    if (redactedBox) {
      redactedBox.innerHTML = data.identity.redactedIdentifiers
        .map(function (item) {
          return (
            '<div class="redacted-row">' +
            '  <span class="redacted-label">' + escapeHtml(item.label) + '</span>' +
            '  <span class="redacted-value">' + escapeHtml(item.masked) + ' // REDACTED</span>' +
            '</div>'
          );
        })
        .join('');
    }
  }

  function setupHudControls() {
    const crtBtn = document.getElementById('toggle-crt');
    const sfxBtn = document.getElementById('toggle-sfx');

    if (crtBtn) {
      crtBtn.addEventListener('click', function () {
        const active = document.body.classList.toggle('crt-enabled');
        crtBtn.classList.toggle('is-on', active);
        crtBtn.textContent = active ? 'CRT:ON' : 'CRT:OFF';
        sfx.click();
        showToast(active ? '[ CRT SCANLINES: ON ]' : '[ CRT SCANLINES: OFF ]');
      });
    }

    if (sfxBtn) {
      sfxBtn.addEventListener('click', function () {
        const next = !sfx.isEnabled();
        sfx.setEnabled(next);
        sfxBtn.classList.toggle('is-on', next);
        sfxBtn.textContent = next ? 'SFX:ON' : 'SFX:OFF';
        showToast(next ? '[ 8-BIT SFX: ENABLED ]' : '[ 8-BIT SFX: MUTED ]');
      });
    }

    document.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        sfx.hover();
      });
    });

    // Active section highlight on scroll
    const navLinks = Array.from(document.querySelectorAll('.hud-link'));
    const sections = navLinks
      .map(function (link) {
        const id = link.getAttribute('href').slice(1);
        return document.getElementById(id);
      })
      .filter(Boolean);

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              navLinks.forEach(function (link) {
                const match = link.getAttribute('href') === '#' + entry.target.id;
                link.classList.toggle('active', match);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach(function (sec) {
        observer.observe(sec);
      });
    }
  }

  renderIdentity();
  renderAbout();
  renderVideoSection();
  renderSkillList('skills-code', data.skills.codeAndSystems, false);
  renderSkillList('skills-creative', data.skills.creativeAndTools, true);
  renderExperience();
  renderEducation();
  renderProjects();
  renderContact();
  setupHudControls();
  setupArcadeModal();
})();
