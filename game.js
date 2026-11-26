/**
 * ChronoCraft: Core Physics, Rendering, & State Machine
 */

(function () {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  // DOM Elements
  const eraIndicator = document.getElementById('era-indicator');
  const eraText = document.getElementById('era-text');
  const cooldownFill = document.getElementById('cooldown-fill');
  const cooldownReadyText = document.getElementById('cooldown-ready-text');
  const shardCountEl = document.getElementById('shard-count');
  const deathCountEl = document.getElementById('death-count');
  const levelIndicatorEl = document.getElementById('level-indicator');
  const startOverlay = document.getElementById('start-overlay');
  const victoryOverlay = document.getElementById('victory-overlay');
  const btnStart = document.getElementById('btn-start');
  const btnRestart = document.getElementById('btn-restart');
  const btnAudio = document.getElementById('btn-audio');
  const btnParticles = document.getElementById('btn-particles');
  const finalShardsEl = document.getElementById('final-shards');
  const finalDeathsEl = document.getElementById('final-deaths');
  const finalRankEl = document.getElementById('final-rank');

  // Game Constants
  const GRAVITY = 0.58;
  const MOVE_SPEED = 4.2;
  const JUMP_FORCE = -11.5;
  const BOOST_FORCE = -16.5;
  const SHIFT_COOLDOWN_MS = 800; // 0.8s between shifts

  // Game State
  let currentLevelIdx = 0;
  let currentEra = 'ancient'; // 'ancient' | 'modern'
  let lastShiftTime = 0;
  let totalDeaths = 0;
  let collectedShardIds = new Set();
  let isRunning = false;
  let highParticles = true;

  // Particle System
  let particles = [];
  let temporalWave = null; // Visual ripple when shifting

  // Input tracking
  const keys = {
    left: false,
    right: false,
    jump: false,
    shift: false
  };

  // Player Definition
  const player = {
    x: 60,
    y: 380,
    w: 24,
    h: 34,
    vx: 0,
    vy: 0,
    grounded: false,
    facing: 1, // 1 right, -1 left
    trail: []
  };

  // =========================================================================
  // Input Listeners
  // =========================================================================
  window.addEventListener('keydown', (e) => {
    if (!isRunning) return;

    if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') {
      keys.left = true;
      player.facing = -1;
    }
    if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') {
      keys.right = true;
      player.facing = 1;
    }
    if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
      keys.jump = true;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      attemptTemporalShift();
    }
    if (e.key === 'r' || e.key === 'R') {
      respawnPlayer(true);
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') keys.left = false;
    if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') keys.right = false;
    if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') keys.jump = false;
  });

  // Buttons
  btnStart.addEventListener('click', () => {
    window.soundEngine.init();
    startOverlay.classList.add('hidden');
    isRunning = true;
    loadLevel(0);
  });

  btnRestart.addEventListener('click', () => {
    victoryOverlay.classList.add('hidden');
    currentLevelIdx = 0;
    totalDeaths = 0;
    collectedShardIds.clear();
    deathCountEl.textContent = '0';
    loadLevel(0);
    isRunning = true;
  });

  btnAudio.addEventListener('click', () => {
    window.soundEngine.enabled = !window.soundEngine.enabled;
    btnAudio.textContent = window.soundEngine.enabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
  });

  btnParticles.addEventListener('click', () => {
    highParticles = !highParticles;
    btnParticles.textContent = highParticles ? '✨ FX: High' : '✨ FX: Low';
  });

  // =========================================================================
  // Temporal Mechanics
  // =========================================================================
  function attemptTemporalShift() {
    const now = performance.now();
    if (now - lastShiftTime < SHIFT_COOLDOWN_MS) return;

    lastShiftTime = now;
    currentEra = currentEra === 'ancient' ? 'modern' : 'ancient';

    // Update UI Badges
    if (currentEra === 'modern') {
      eraIndicator.classList.add('modern');
      eraText.textContent = 'CYBER ERA';
      eraIndicator.querySelector('.era-icon').textContent = '⚡';
    } else {
      eraIndicator.classList.remove('modern');
      eraText.textContent = 'ANCIENT ERA';
      eraIndicator.querySelector('.era-icon').textContent = '🏛️';
    }

    // Audio & Shockwave Effect
    window.soundEngine.playShift(currentEra === 'modern');
    createTemporalShockwave(player.x + player.w / 2, player.y + player.h / 2);

    // Spawn temporal dimensional dust particles
    for (let i = 0; i < 28; i++) {
      particles.push({
        x: player.x + player.w / 2,
        y: player.y + player.h / 2,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        color: currentEra === 'modern' ? '#06B6D4' : '#F59E0B',
        radius: Math.random() * 4 + 2,
        alpha: 1,
        life: 45
      });
    }
  }

  function createTemporalShockwave(x, y) {
    temporalWave = {
      x,
      y,
      radius: 5,
      maxRadius: 360,
      alpha: 0.85,
      color: currentEra === 'modern' ? 'rgba(6, 182, 212,' : 'rgba(245, 158, 11,'
    };
  }

  // =========================================================================
  // Level Management
  // =========================================================================
  function loadLevel(idx) {
    if (idx >= LEVELS.length) {
      triggerVictory();
      return;
    }

    currentLevelIdx = idx;
    const level = LEVELS[idx];

    levelIndicatorEl.textContent = `${idx + 1} / ${LEVELS.length}`;
    updateShardUI();

    // Reset Player to Spawn
    player.x = level.spawn.x;
    player.y = level.spawn.y;
    player.vx = 0;
    player.vy = 0;
    player.trail = [];

    // Reset Era to Ancient for consistency
    currentEra = 'ancient';
    eraIndicator.classList.remove('modern');
    eraText.textContent = 'ANCIENT ERA';
    eraIndicator.querySelector('.era-icon').textContent = '🏛️';
    lastShiftTime = 0;
  }

  function respawnPlayer(manual = false) {
    if (!manual) {
      totalDeaths++;
      deathCountEl.textContent = totalDeaths;
      window.soundEngine.playDeath();
    }

    // Death burst
    for (let i = 0; i < 30; i++) {
      particles.push({
        x: player.x + player.w / 2,
        y: player.y + player.h / 2,
        vx: (Math.random() - 0.5) * 7,
        vy: (Math.random() - 0.5) * 7,
        color: '#EF4444',
        radius: Math.random() * 4 + 2,
        alpha: 1,
        life: 35
      });
    }

    const lvl = LEVELS[currentLevelIdx];
    player.x = lvl.spawn.x;
    player.y = lvl.spawn.y;
    player.vx = 0;
    player.vy = 0;
  }

  function updateShardUI() {
    const lvl = LEVELS[currentLevelIdx];
    let collectedInLvl = 0;
    lvl.shards.forEach((s) => {
      if (collectedShardIds.has(s.id)) collectedInLvl++;
    });
    shardCountEl.textContent = `${collectedInLvl} / ${lvl.shards.length}`;
  }

  function triggerVictory() {
    isRunning = false;
    window.soundEngine.playLevelComplete();

    finalShardsEl.textContent = `${collectedShardIds.size} / 15`;
    finalDeathsEl.textContent = totalDeaths;

    if (totalDeaths === 0 && collectedShardIds.size === 15) {
      finalRankEl.textContent = '✨ TIME LORD (PERFECT)';
    } else if (collectedShardIds.size === 15) {
      finalRankEl.textContent = '🌟 CHRONO ARCHITECT';
    } else {
      finalRankEl.textContent = '⏳ TEMPORAL TRAVELER';
    }

    victoryOverlay.classList.remove('hidden');
  }

  // =========================================================================
  // Physics & Collision Engine
  // =========================================================================
  function getActiveSolids() {
    const lvl = LEVELS[currentLevelIdx];
    const solids = [...lvl.sharedBlocks];

    if (currentEra === 'ancient') {
      solids.push(...lvl.ancientBlocks);
    } else {
      solids.push(...lvl.modernBlocks);
    }
    return solids;
  }

  function getActiveHazards() {
    const lvl = LEVELS[currentLevelIdx];
    return currentEra === 'ancient' ? lvl.hazards.ancient : lvl.hazards.modern;
  }

  function update() {
    if (!isRunning) return;

    // Horizontal Movement
    if (keys.left) {
      player.vx = -MOVE_SPEED;
    } else if (keys.right) {
      player.vx = MOVE_SPEED;
    } else {
      player.vx *= 0.78; // friction
      if (Math.abs(player.vx) < 0.1) player.vx = 0;
    }

    // Jump
    if (keys.jump && player.grounded) {
      player.vy = JUMP_FORCE;
      player.grounded = false;
      window.soundEngine.playJump();

      // Jump puff particles
      if (highParticles) {
        for (let i = 0; i < 6; i++) {
          particles.push({
            x: player.x + player.w / 2,
            y: player.y + player.h,
            vx: (Math.random() - 0.5) * 3,
            vy: Math.random() * -1.5,
            color: '#94A3B8',
            radius: 2.5,
            alpha: 0.8,
            life: 20
          });
        }
      }
    }

    // Gravity
    player.vy += GRAVITY;
    if (player.vy > 13) player.vy = 13; // terminal velocity

    // Record trail
    if (highParticles && (Math.abs(player.vx) > 0.5 || Math.abs(player.vy) > 0.5)) {
      player.trail.unshift({ x: player.x, y: player.y, era: currentEra });
      if (player.trail.length > 7) player.trail.pop();
    }

    // Horizontal collision
    player.x += player.vx;
    let solids = getActiveSolids();
    for (const block of solids) {
      if (checkAABB(player, block)) {
        if (player.vx > 0) {
          player.x = block.x - player.w;
        } else if (player.vx < 0) {
          player.x = block.x + block.w;
        }
        player.vx = 0;
      }
    }

    // Vertical collision
    player.y += player.vy;
    player.grounded = false;
    solids = getActiveSolids();

    for (const block of solids) {
      if (checkAABB(player, block)) {
        if (player.vy > 0) {
          // Landing on top
          player.y = block.y - player.h;
          player.vy = 0;
          player.grounded = true;

          // Check if this block is a boost pad
          if (block.type === 'boost_pad') {
            player.vy = BOOST_FORCE;
            player.grounded = false;
            window.soundEngine.playJump();
          }
        } else if (player.vy < 0) {
          // Hitting ceiling
          player.y = block.y + block.h;
          player.vy = 0;
        }
      }
    }

    // Hazard collision
    const hazards = getActiveHazards();
    for (const hz of hazards) {
      if (checkAABB(player, hz)) {
        respawnPlayer();
        return;
      }
    }

    // Pitfall boundary check
    if (player.y > canvas.height + 60) {
      respawnPlayer();
      return;
    }

    // Screen left/right clamp
    if (player.x < 0) player.x = 0;
    if (player.x + player.w > canvas.width) player.x = canvas.width - player.w;

    // Shard Collection
    const lvl = LEVELS[currentLevelIdx];
    lvl.shards.forEach((s) => {
      if (!collectedShardIds.has(s.id)) {
        if (s.era === 'both' || s.era === currentEra) {
          const shardBox = { x: s.x - 12, y: s.y - 12, w: 24, h: 24 };
          if (checkAABB(player, shardBox)) {
            collectedShardIds.add(s.id);
            window.soundEngine.playShardCollect();
            updateShardUI();

            // Collect sparkle particles
            for (let i = 0; i < 14; i++) {
              particles.push({
                x: s.x,
                y: s.y,
                vx: (Math.random() - 0.5) * 5,
                vy: (Math.random() - 0.5) * 5,
                color: '#38BDF8',
                radius: 3,
                alpha: 1,
                life: 25
              });
            }
          }
        }
      }
    });

    // Level Exit Portal Collision
    if (checkAABB(player, lvl.exit)) {
      window.soundEngine.playLevelComplete();
      loadLevel(currentLevelIdx + 1);
    }

    // Update cooldown bar
    const elapsed = performance.now() - lastShiftTime;
    const progress = Math.min(1, elapsed / SHIFT_COOLDOWN_MS);
    cooldownFill.style.width = `${progress * 100}%`;
    if (progress >= 1) {
      cooldownReadyText.textContent = 'READY (SPACE)';
      cooldownReadyText.style.color = 'var(--success)';
    } else {
      cooldownReadyText.textContent = 'CHARGING...';
      cooldownReadyText.style.color = 'var(--text-muted)';
    }

    // Update particles
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 1 / p.life;
    });
    particles = particles.filter((p) => p.alpha > 0);

    // Update shockwave
    if (temporalWave) {
      temporalWave.radius += 14;
      temporalWave.alpha -= 0.04;
      if (temporalWave.radius > temporalWave.maxRadius || temporalWave.alpha <= 0) {
        temporalWave = null;
      }
    }
  }

  function checkAABB(r1, r2) {
    return (
      r1.x < r2.x + r2.w &&
      r1.x + r1.w > r2.x &&
      r1.y < r2.y + r2.h &&
      r1.y + r1.h > r2.y
    );
  }

  // =========================================================================
  // Rendering
  // =========================================================================
  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Dynamic Background based on Era
    renderBackground();

    // 2. Render Platforms (Ghost platforms of alternate era + solid current era)
    renderPlatforms();

    // 3. Render Hazards
    renderHazards();

    // 4. Render Exit Portal
    renderExitPortal();

    // 5. Render Chrono Shards
    renderShards();

    // 6. Render Player Ghost Trail & Avatar
    renderPlayer();

    // 7. Render Particles & Shockwave
    renderFX();

    // Loop
    update();
    requestAnimationFrame(render);
  }

  function renderBackground() {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    if (currentEra === 'ancient') {
      grad.addColorStop(0, '#1E1B18');
      grad.addColorStop(1, '#3B210C');
    } else {
      grad.addColorStop(0, '#061325');
      grad.addColorStop(1, '#082F49');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle background grid
    ctx.strokeStyle = currentEra === 'ancient' ? 'rgba(217, 119, 6, 0.07)' : 'rgba(6, 182, 212, 0.08)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }

  function renderPlatforms() {
    const lvl = LEVELS[currentLevelIdx];

    // Shared bedrock
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    lvl.sharedBlocks.forEach((b) => {
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeRect(b.x, b.y, b.w, b.h);
    });

    // Alternate Era (Rendered as translucent "Ghosts" so players can anticipate where to shift)
    const alternateBlocks = currentEra === 'ancient' ? lvl.modernBlocks : lvl.ancientBlocks;
    ctx.fillStyle = currentEra === 'ancient' ? 'rgba(6, 182, 212, 0.18)' : 'rgba(217, 119, 6, 0.18)';
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = currentEra === 'ancient' ? 'rgba(6, 182, 212, 0.35)' : 'rgba(217, 119, 6, 0.35)';

    alternateBlocks.forEach((b) => {
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeRect(b.x, b.y, b.w, b.h);
    });
    ctx.setLineDash([]); // Reset dash

    // Current Era Solids
    if (currentEra === 'ancient') {
      lvl.ancientBlocks.forEach((b) => {
        ctx.fillStyle = '#B45309';
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeRect(b.x, b.y, b.w, b.h);

        // Stone cracks detail
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.fillRect(b.x + 8, b.y + 4, b.w - 16, 3);
      });
    } else {
      lvl.modernBlocks.forEach((b) => {
        if (b.type === 'boost_pad') {
          ctx.fillStyle = '#EC4899';
          ctx.strokeStyle = '#F472B6';
          ctx.lineWidth = 2;
          ctx.fillRect(b.x, b.y, b.w, b.h);
          ctx.strokeRect(b.x, b.y, b.w, b.h);
          // Arrow upward
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText('▲ BOOST ▲', b.x + 6, b.y + 13);
        } else {
          ctx.fillStyle = '#0891B2';
          ctx.strokeStyle = '#22D3EE';
          ctx.lineWidth = 2;
          ctx.fillRect(b.x, b.y, b.w, b.h);
          ctx.strokeRect(b.x, b.y, b.w, b.h);
          // Futuristic tech strip
          ctx.fillStyle = 'rgba(255,255,255,0.4)';
          ctx.fillRect(b.x + 4, b.y + 3, b.w - 8, 2);
        }
      });
    }
  }

  function renderHazards() {
    const hazards = getActiveHazards();
    hazards.forEach((h) => {
      if (h.type === 'acid_water') {
        ctx.fillStyle = 'rgba(234, 88, 12, 0.7)';
        ctx.fillRect(h.x, h.y, h.w, h.h);
      } else if (h.type === 'plasma_grid') {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.75)';
        ctx.fillRect(h.x, h.y, h.w, h.h);
        // glowing grid lines
        ctx.strokeStyle = '#FCA5A5';
        ctx.strokeRect(h.x, h.y, h.w, h.h);
      } else if (h.type === 'laser_barrier') {
        const pulse = (Math.sin(performance.now() * 0.008) + 1) * 0.4 + 0.2;
        ctx.fillStyle = `rgba(239, 68, 68, ${pulse})`;
        ctx.fillRect(h.x, h.y, h.w, h.h);
      } else {
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(h.x, h.y, h.w, h.h);
      }
    });
  }

  function renderExitPortal() {
    const exit = LEVELS[currentLevelIdx].exit;
    const time = performance.now() * 0.004;

    ctx.save();
    ctx.translate(exit.x + exit.w / 2, exit.y + exit.h / 2);

    // Swirling portal aura
    const grad = ctx.createRadialGradient(0, 0, 5, 0, 0, exit.h / 1.5);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.4, '#8B5CF6');
    grad.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, exit.h / 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Portal Ring
    ctx.rotate(time);
    ctx.strokeStyle = '#C084FC';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, exit.w / 2, exit.h / 2, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  function renderShards() {
    const lvl = LEVELS[currentLevelIdx];
    const time = performance.now() * 0.003;

    lvl.shards.forEach((s) => {
      if (collectedShardIds.has(s.id)) return;

      const isVisible = s.era === 'both' || s.era === currentEra;
      const floatY = s.y + Math.sin(time * 2 + s.id) * 4;

      ctx.save();
      ctx.translate(s.x, floatY);
      ctx.rotate(time);

      if (isVisible) {
        ctx.fillStyle = '#38BDF8';
        ctx.shadowColor = '#0284C7';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(0, -9);
        ctx.lineTo(8, 0);
        ctx.lineTo(0, 9);
        ctx.lineTo(-8, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        // Translucent ghost shard in alternate era
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -9);
        ctx.lineTo(8, 0);
        ctx.lineTo(0, 9);
        ctx.lineTo(-8, 0);
        ctx.closePath();
        ctx.stroke();
      }

      ctx.restore();
    });
  }

  function renderPlayer() {
    // 1. Trail
    player.trail.forEach((t, i) => {
      const alpha = (1 - i / player.trail.length) * 0.35;
      ctx.fillStyle = t.era === 'modern' ? `rgba(6, 182, 212, ${alpha})` : `rgba(245, 158, 11, ${alpha})`;
      ctx.fillRect(t.x, t.y, player.w, player.h);
    });

    // 2. Character Body
    ctx.save();
    ctx.fillStyle = currentEra === 'modern' ? '#22D3EE' : '#F59E0B';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;

    // Rounded hero rectangle
    ctx.beginPath();
    ctx.roundRect(player.x, player.y, player.w, player.h, 6);
    ctx.fill();
    ctx.stroke();

    // Visor / Eyes
    ctx.fillStyle = '#0F172A';
    const eyeX = player.facing === 1 ? player.x + 13 : player.x + 3;
    ctx.fillRect(eyeX, player.y + 7, 8, 4);

    // Glowing belt core
    ctx.fillStyle = currentEra === 'modern' ? '#FFFFFF' : '#FEF08A';
    ctx.beginPath();
    ctx.arc(player.x + player.w / 2, player.y + 20, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function renderFX() {
    // Shockwave
    if (temporalWave) {
      ctx.save();
      ctx.strokeStyle = `${temporalWave.color} ${temporalWave.alpha})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(temporalWave.x, temporalWave.y, temporalWave.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Floating particles
    particles.forEach((p) => {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  // Kickstart Render Loop
  requestAnimationFrame(render);
})();
