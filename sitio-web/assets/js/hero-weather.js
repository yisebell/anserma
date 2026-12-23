/* ==========================================================================
   ANSERMA HISTÓRICA — Motor de Clima en Vivo y Ciclo Mañana / Tarde / Noche
   para el Relieve Simbólico SVG de la Cuchilla de Todos los Santos (index.html)
   ========================================================================== */

(function () {
  const ANSERMA_LAT = 5.2296;
  const ANSERMA_LNG = -75.7878;

  // Paletas atmosféricas cuidadosamente diseñadas con contraste garantizado
  const THEMES = {
    manana: {
      soleado: {
        skyTop: '#CFE4F2', skyMid: '#F3EFE4', skyBot: '#E6F2EA',
        mtnBack1: '#5B7F94', mtnBack2: '#375669',
        mtnMid1: '#247D5B', mtnMid2: '#144231',
        mtnFront1: '#3CA37A', mtnFront2: '#164E3A',
        sunPos: { cx: 398, cy: 84 }, sunColor1: '#F7DC79', sunColor2: '#E58A52',
        showSun: true, showMoon: false, showStars: false, showWindows: false,
        cloudColor: '#FFFFFF', cloudOpacity: 0.82, cloudDensity: 1,
        rain: false, storm: false, fogOpacity: 0.16,
        skyLabelFill: '#1D303B', skyLabelStroke: 'rgba(255,255,255,0.88)',
        riverLabelFill: '#FAF5EB', riverLabelStroke: 'rgba(12,43,32,0.85)',
        label: 'Mañana despejada'
      },
      nublado: {
        skyTop: '#AEBFC9', skyMid: '#CFD9DE', skyBot: '#D8E3DF',
        mtnBack1: '#4D6775', mtnBack2: '#334854',
        mtnMid1: '#226950', mtnMid2: '#143C2E',
        mtnFront1: '#328264', mtnFront2: '#154434',
        sunPos: { cx: 398, cy: 84 }, sunColor1: '#F2E5B8', sunColor2: '#D9C89A',
        showSun: true, showMoon: false, showStars: false, showWindows: false,
        cloudColor: '#E6EEF2', cloudOpacity: 0.92, cloudDensity: 2,
        rain: false, storm: false, fogOpacity: 0.34,
        skyLabelFill: '#182832', skyLabelStroke: 'rgba(240,246,249,0.9)',
        riverLabelFill: '#FAF5EB', riverLabelStroke: 'rgba(12,43,32,0.88)',
        label: 'Mañana nublada'
      },
      lluvia: {
        skyTop: '#5E7482', skyMid: '#7F94A1', skyBot: '#94A6AE',
        mtnBack1: '#374D59', mtnBack2: '#24353E',
        mtnMid1: '#1C5743', mtnMid2: '#103126',
        mtnFront1: '#276B53', mtnFront2: '#11362A',
        sunPos: { cx: 398, cy: 84 }, sunColor1: '#D8E0E4', sunColor2: '#9CB0BC',
        showSun: false, showMoon: false, showStars: false, showWindows: true,
        cloudColor: '#697D8A', cloudOpacity: 0.95, cloudDensity: 2,
        rain: true, storm: false, fogOpacity: 0.38,
        skyLabelFill: '#FAF5EB', skyLabelStroke: 'rgba(22,34,42,0.88)',
        riverLabelFill: '#FAF5EB', riverLabelStroke: 'rgba(12,35,28,0.9)',
        label: 'Mañana lluviosa'
      },
      tormenta: {
        skyTop: '#2E3B46', skyMid: '#455764', skyBot: '#576873',
        mtnBack1: '#283640', mtnBack2: '#1A242B',
        mtnMid1: '#164234', mtnMid2: '#0D271E',
        mtnFront1: '#1E5240', mtnFront2: '#0E2D22',
        sunPos: { cx: 398, cy: 84 }, sunColor1: '#D8E0E4', sunColor2: '#9CB0BC',
        showSun: false, showMoon: false, showStars: false, showWindows: true,
        cloudColor: '#3B4A57', cloudOpacity: 0.97, cloudDensity: 2,
        rain: true, storm: true, fogOpacity: 0.42,
        skyLabelFill: '#FAF0CD', skyLabelStroke: 'rgba(16,22,28,0.92)',
        riverLabelFill: '#FAF5EB', riverLabelStroke: 'rgba(10,24,18,0.92)',
        label: 'Tormenta eléctrica'
      }
    },
    tarde: {
      soleado: {
        skyTop: '#5E85A6', skyMid: '#E9B98A', skyBot: '#F5D8A8',
        mtnBack1: '#5E687B', mtnBack2: '#394254',
        mtnMid1: '#236B4E', mtnMid2: '#133A2B',
        mtnFront1: '#358966', mtnFront2: '#154432',
        sunPos: { cx: 118, cy: 112 }, sunColor1: '#FFE27A', sunColor2: '#D95D39',
        showSun: true, showMoon: false, showStars: false, showWindows: false,
        cloudColor: '#FDE6CC', cloudOpacity: 0.84, cloudDensity: 1,
        rain: false, storm: false, fogOpacity: 0.14,
        skyLabelFill: '#22160F', skyLabelStroke: 'rgba(255,243,224,0.9)',
        riverLabelFill: '#FAF5EB', riverLabelStroke: 'rgba(18,38,28,0.88)',
        label: 'Tarde soleada'
      },
      nublado: {
        skyTop: '#7B8894', skyMid: '#B9B3AC', skyBot: '#D2C8BC',
        mtnBack1: '#4D5966', mtnBack2: '#313B45',
        mtnMid1: '#205B46', mtnMid2: '#123528',
        mtnFront1: '#2E7259', mtnFront2: '#143B2D',
        sunPos: { cx: 118, cy: 112 }, sunColor1: '#F4DF95', sunColor2: '#D49A6A',
        showSun: true, showMoon: false, showStars: false, showWindows: false,
        cloudColor: '#D5D2CE', cloudOpacity: 0.92, cloudDensity: 2,
        rain: false, storm: false, fogOpacity: 0.30,
        skyLabelFill: '#22160F', skyLabelStroke: 'rgba(245,240,234,0.9)',
        riverLabelFill: '#FAF5EB', riverLabelStroke: 'rgba(14,35,27,0.9)',
        label: 'Tarde nublada'
      },
      lluvia: {
        skyTop: '#4A5866', skyMid: '#687684', skyBot: '#7F8C96',
        mtnBack1: '#34414D', mtnBack2: '#222C34',
        mtnMid1: '#184A39', mtnMid2: '#0E2B21',
        mtnFront1: '#225D48', mtnFront2: '#0F3025',
        sunPos: { cx: 118, cy: 112 }, sunColor1: '#C4CFD6', sunColor2: '#8999A6',
        showSun: false, showMoon: false, showStars: false, showWindows: true,
        cloudColor: '#586673', cloudOpacity: 0.95, cloudDensity: 2,
        rain: true, storm: false, fogOpacity: 0.38,
        skyLabelFill: '#FAF5EB', skyLabelStroke: 'rgba(20,28,36,0.9)',
        riverLabelFill: '#FAF5EB', riverLabelStroke: 'rgba(10,28,22,0.92)',
        label: 'Tarde lluviosa'
      },
      tormenta: {
        skyTop: '#242D38', skyMid: '#3A4654', skyBot: '#4E5A66',
        mtnBack1: '#232E38', mtnBack2: '#161E26',
        mtnMid1: '#133A2E', mtnMid2: '#0B221A',
        mtnFront1: '#1A493A', mtnFront2: '#0C261E',
        sunPos: { cx: 118, cy: 112 }, sunColor1: '#C4CFD6', sunColor2: '#8999A6',
        showSun: false, showMoon: false, showStars: false, showWindows: true,
        cloudColor: '#313C47', cloudOpacity: 0.97, cloudDensity: 2,
        rain: true, storm: true, fogOpacity: 0.44,
        skyLabelFill: '#FAF0CD', skyLabelStroke: 'rgba(12,18,24,0.94)',
        riverLabelFill: '#FAF5EB', riverLabelStroke: 'rgba(10,22,18,0.94)',
        label: 'Tormenta de tarde'
      }
    },
    noche: {
      soleado: {
        skyTop: '#0B1624', skyMid: '#15283D', skyBot: '#1E394F',
        mtnBack1: '#1F3547', mtnBack2: '#13222E',
        mtnMid1: '#123D2E', mtnMid2: '#0A241B',
        mtnFront1: '#174E3B', mtnFront2: '#0C2A20',
        sunPos: { cx: 412, cy: 76 }, sunColor1: '#FAF0CD', sunColor2: '#DFC785',
        showSun: false, showMoon: true, showStars: true, showWindows: true,
        cloudColor: '#294054', cloudOpacity: 0.55, cloudDensity: 1,
        rain: false, storm: false, fogOpacity: 0.14,
        skyLabelFill: '#FAF0CD', skyLabelStroke: 'rgba(11,22,36,0.92)',
        riverLabelFill: '#E6F2F7', riverLabelStroke: 'rgba(8,22,18,0.92)',
        label: 'Noche despejada'
      },
      nublado: {
        skyTop: '#131D29', skyMid: '#213040', skyBot: '#2C3D4D',
        mtnBack1: '#21303D', mtnBack2: '#141E26',
        mtnMid1: '#12382B', mtnMid2: '#0A2119',
        mtnFront1: '#164535', mtnFront2: '#0B241C',
        sunPos: { cx: 412, cy: 76 }, sunColor1: '#E5DEC8', sunColor2: '#B8B09C',
        showSun: false, showMoon: true, showStars: false, showWindows: true,
        cloudColor: '#354859', cloudOpacity: 0.88, cloudDensity: 2,
        rain: false, storm: false, fogOpacity: 0.28,
        skyLabelFill: '#FAF0CD', skyLabelStroke: 'rgba(15,24,34,0.92)',
        riverLabelFill: '#E6F2F7', riverLabelStroke: 'rgba(8,22,18,0.92)',
        label: 'Noche nublada'
      },
      lluvia: {
        skyTop: '#0C141D', skyMid: '#182430', skyBot: '#243340',
        mtnBack1: '#1B2833', mtnBack2: '#101921',
        mtnMid1: '#0F3025', mtnMid2: '#081C15',
        mtnFront1: '#133C2E', mtnFront2: '#092018',
        sunPos: { cx: 412, cy: 76 }, sunColor1: '#D0D8DE', sunColor2: '#9AA8B3',
        showSun: false, showMoon: false, showStars: false, showWindows: true,
        cloudColor: '#253340', cloudOpacity: 0.95, cloudDensity: 2,
        rain: true, storm: false, fogOpacity: 0.34,
        skyLabelFill: '#FAF0CD', skyLabelStroke: 'rgba(10,16,24,0.94)',
        riverLabelFill: '#E6F2F7', riverLabelStroke: 'rgba(8,20,16,0.94)',
        label: 'Noche lluviosa'
      },
      tormenta: {
        skyTop: '#070D14', skyMid: '#121B26', skyBot: '#1E2936',
        mtnBack1: '#16202A', mtnBack2: '#0C131A',
        mtnMid1: '#0D2920', mtnMid2: '#071712',
        mtnFront1: '#113328', mtnFront2: '#071B14',
        sunPos: { cx: 412, cy: 76 }, sunColor1: '#D0D8DE', sunColor2: '#9AA8B3',
        showSun: false, showMoon: false, showStars: false, showWindows: true,
        cloudColor: '#1E2833', cloudOpacity: 0.97, cloudDensity: 2,
        rain: true, storm: true, fogOpacity: 0.40,
        skyLabelFill: '#ECC95C', skyLabelStroke: 'rgba(7,13,20,0.95)',
        riverLabelFill: '#FAF5EB', riverLabelStroke: 'rgba(7,16,13,0.95)',
        label: 'Tormenta nocturna'
      }
    }
  };

  function getSystemPeriod() {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return 'manana';
    if (h >= 12 && h < 18) return 'tarde';
    return 'noche';
  }

  function mapWmoToWeather(current) {
    const code = Number(current.weather_code || 0);
    const precip = Number(current.precipitation || 0);
    const rain = Number(current.rain || 0);
    const clouds = Number(current.cloud_cover != null ? current.cloud_cover : 50);

    if (code >= 95) return 'tormenta';

    // En zonas andinas como Anserma (1.790 m), los modelos suelen emitir llovizna traza
    // (código 51/61/80 con < 0.4 mm) cuando en realidad el cielo está nublado sin lluvia real.
    const isStrongRainCode = (code >= 63 && code <= 67) || (code >= 81 && code <= 82);
    if (code >= 51) {
      if (isStrongRainCode || precip >= 0.4 || rain >= 0.3) return 'lluvia';
      return clouds >= 55 ? 'nublado' : 'soleado';
    }

    if (code === 0 || code === 1) return 'soleado';
    if (code === 2) return clouds >= 50 ? 'nublado' : 'soleado';
    if (code === 3 || code === 45 || code === 48) return 'nublado';
    return clouds >= 55 ? 'nublado' : 'soleado';
  }

  function initHeroAtmosphere() {
    const svg = document.getElementById('anserma-hero-svg');
    if (!svg) return;

    let currentPeriod = getSystemPeriod();
    let currentWeather = 'soleado';
    let liveTemp = null;
    let liveWeather = null;
    let isManual = false;

    const statusBadge = document.getElementById('hero-weather-status');
    const periodBtns = document.querySelectorAll('[data-hero-period]');
    const weatherBtns = document.querySelectorAll('[data-hero-weather]');
    const liveBtn = document.getElementById('hero-weather-live');

    function setAttr(id, attr, val) {
      const el = document.getElementById(id);
      if (el) el.setAttribute(attr, val);
    }

    function setDisplay(id, show) {
      const el = document.getElementById(id);
      if (el) el.style.display = show ? '' : 'none';
    }

    function applyScene() {
      const cfg = (THEMES[currentPeriod] && THEMES[currentPeriod][currentWeather]) || THEMES.manana.soleado;

      // Cielo y montañas
      setAttr('sky-stop-1', 'stop-color', cfg.skyTop);
      setAttr('sky-stop-2', 'stop-color', cfg.skyMid);
      setAttr('sky-stop-3', 'stop-color', cfg.skyBot);
      setAttr('mtn-back-1', 'stop-color', cfg.mtnBack1);
      setAttr('mtn-back-2', 'stop-color', cfg.mtnBack2);
      setAttr('mtn-mid-1', 'stop-color', cfg.mtnMid1);
      setAttr('mtn-mid-2', 'stop-color', cfg.mtnMid2);
      setAttr('mtn-front-1', 'stop-color', cfg.mtnFront1);
      setAttr('mtn-front-2', 'stop-color', cfg.mtnFront2);

      // Sol / Luna / Estrellas / Ventanas iluminadas
      setAttr('sun-stop-1', 'stop-color', cfg.sunColor1);
      setAttr('sun-stop-2', 'stop-color', cfg.sunColor2);
      const sunGroup = document.getElementById('hero-sun-group');
      if (sunGroup) {
        sunGroup.setAttribute('transform', `translate(${cfg.sunPos.cx}, ${cfg.sunPos.cy})`);
        sunGroup.style.display = cfg.showSun ? '' : 'none';
      }
      setDisplay('hero-moon-group', cfg.showMoon);
      setDisplay('hero-stars-group', cfg.showStars);
      setDisplay('hero-lit-windows', cfg.showWindows);

      // Nubes, niebla, lluvia y rayos
      const cloudsBase = document.getElementById('hero-clouds-base');
      const cloudsHeavy = document.getElementById('hero-clouds-heavy');
      if (cloudsBase) {
        cloudsBase.setAttribute('fill', cfg.cloudColor);
        cloudsBase.setAttribute('fill-opacity', cfg.cloudOpacity);
      }
      if (cloudsHeavy) {
        cloudsHeavy.setAttribute('fill', cfg.cloudColor);
        cloudsHeavy.setAttribute('fill-opacity', cfg.cloudOpacity);
        cloudsHeavy.style.display = cfg.cloudDensity >= 2 ? '' : 'none';
      }
      const fog = document.getElementById('hero-valley-fog');
      if (fog) fog.setAttribute('opacity', cfg.fogOpacity);

      setDisplay('hero-rain-group', cfg.rain);
      setDisplay('hero-lightning-group', cfg.storm);

      // Contraste adaptativo garantizado en las etiquetas de texto del SVG
      const tatamaTxt = document.getElementById('hero-tatama-label');
      if (tatamaTxt) {
        tatamaTxt.setAttribute('fill', cfg.skyLabelFill);
        tatamaTxt.setAttribute('stroke', cfg.skyLabelStroke);
      }
      ['hero-risaralda-label', 'hero-cauca-label', 'hero-tuneles-label'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.setAttribute('fill', cfg.riverLabelFill);
          el.setAttribute('stroke', cfg.riverLabelStroke);
        }
      });

      // Actualizar botones activos
      periodBtns.forEach((b) => {
        const active = b.getAttribute('data-hero-period') === currentPeriod;
        b.classList.toggle('bg-cafetal-700', active);
        b.classList.toggle('text-pergamino-50', active);
        b.classList.toggle('border-cafetal-700', active);
        b.classList.toggle('bg-pergamino-100', !active);
        b.classList.toggle('text-tinta-800', !active);
      });
      weatherBtns.forEach((b) => {
        const active = b.getAttribute('data-hero-weather') === currentWeather;
        b.classList.toggle('bg-oro-500', active);
        b.classList.toggle('text-tinta-900', active);
        b.classList.toggle('border-oro-600', active);
        b.classList.toggle('bg-pergamino-100', !active);
        b.classList.toggle('text-tinta-800', !active);
      });

      // Badge de estado en vivo / simulado
      if (statusBadge) {
        const nowStr = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
        if (!isManual && liveTemp !== null) {
          statusBadge.textContent = `Anserma en vivo (${nowStr}) · ${Math.round(liveTemp)} °C · ${cfg.label}`;
        } else if (!isManual) {
          statusBadge.textContent = `Hora local (${nowStr}) · ${cfg.label}`;
        } else {
          statusBadge.textContent = `Vista simulada · ${cfg.label}`;
        }
      }
    }

    async function syncLiveWeather() {
      isManual = false;
      currentPeriod = getSystemPeriod();
      applyScene();
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${ANSERMA_LAT}&longitude=${ANSERMA_LNG}&current=temperature_2m,weather_code,precipitation,rain,cloud_cover,is_day&timezone=America%2FBogota`;
        const resp = await fetch(url);
        if (!resp.ok) return;
        const data = await resp.json();
        if (data && data.current) {
          liveTemp = data.current.temperature_2m;
          liveWeather = mapWmoToWeather(data.current);
          if (!isManual) {
            currentWeather = liveWeather;
            applyScene();
          }
        }
      } catch (_) {
        // Fallback silencioso con hora local si no hay conexión
      }
    }

    periodBtns.forEach((b) => {
      b.addEventListener('click', () => {
        isManual = true;
        currentPeriod = b.getAttribute('data-hero-period');
        applyScene();
      });
    });

    weatherBtns.forEach((b) => {
      b.addEventListener('click', () => {
        isManual = true;
        currentWeather = b.getAttribute('data-hero-weather');
        applyScene();
      });
    });

    if (liveBtn) {
      liveBtn.addEventListener('click', () => {
        syncLiveWeather();
      });
    }

    syncLiveWeather();
  }

  document.addEventListener('DOMContentLoaded', initHeroAtmosphere);
})();
