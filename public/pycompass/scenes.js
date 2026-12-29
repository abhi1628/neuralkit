/* ==========================================================================
   Scene painter for the level engine.
   GlitchScenes.paint(theme, time, seed) returns an SVG string: a layered,
   gently animated landscape (sky, sun/moon, stars, clouds, far and near
   layers, water, snow, aurora...). Landmarks and characters are placed on
   top of it in HTML by engine.js.
   ========================================================================== */
var W = 400, H = 220;

  function rng(seed){
    var s = 0;
    for (var i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) >>> 0;
    return function(){ s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  var SKIES = {
    day:   ['#5DB7F0', '#A9DCFA', '#E3F4FF'],
    dawn:  ['#4B5FA8', '#F2A07B', '#FFE2B0'],
    dusk:  ['#26195A', '#B4487A', '#F6A55C'],
    night: ['#070B26', '#15174A', '#2C2A6E'],
    space: ['#02030F', '#080B26', '#121540']
  };

  /* far / near colours for each landscape */
  var LAND = {
    city:     { far:'#5B5F8F', near:'#3A3D66', ground:'#4A4458' },
    desert:   { far:'#E2A35E', near:'#C97F3D', ground:'#E9B872' },
    mountain: { far:'#6F7FAF', near:'#4D5C8A', ground:'#5E8C5A' },
    sea:      { far:'#3E7DB8', near:'#2A6496', ground:'#E8D3A0' },
    island:   { far:'#2E9C9A', near:'#1D7F7D', ground:'#F2DFAE' },
    forest:   { far:'#2F7A4F', near:'#1E5C3A', ground:'#3F6F35' },
    jungle:   { far:'#2C8A4A', near:'#196B34', ground:'#3B5E2B' },
    snow:     { far:'#B9C8E8', near:'#E6EEFB', ground:'#F4F8FF' },
    ice:      { far:'#9FC3E6', near:'#DDEBFA', ground:'#EEF5FF' },
    canyon:   { far:'#C8643B', near:'#A1452A', ground:'#D98A55' },
    savanna:  { far:'#C9A85A', near:'#A9863E', ground:'#D8B86A' },
    river:    { far:'#4E8F64', near:'#356F4B', ground:'#5E9A5E' },
    volcano:  { far:'#5C4B5E', near:'#3D3040', ground:'#4A3B3F' },
    hills:    { far:'#6FA76A', near:'#4F8A4E', ground:'#6BAF5F' },
    space:    { far:'#1E2A66', near:'#123', ground:'#1B2A5C' }
  };

  function hillPath(r, base, amp, step){
    var d = 'M0 ' + H + ' L0 ' + base;
    for (var x = 0; x <= W + step; x += step) {
      var y = base - amp * (0.4 + r() * 0.6);
      d += ' Q' + (x - step / 2) + ' ' + (y - amp * 0.3) + ' ' + x + ' ' + (base - amp * r() * 0.5);
    }
    return d + ' L' + W + ' ' + H + ' Z';
  }
  function peakPath(r, base, amp, n){
    var d = 'M0 ' + H + ' L0 ' + base, step = W / n, caps = '';
    for (var i = 0; i < n; i++) {
      var px = i * step + step / 2 + (r() - 0.5) * step * 0.4;
      var py = base - amp * (0.55 + r() * 0.45);
      d += ' L' + px.toFixed(1) + ' ' + py.toFixed(1) + ' L' + ((i + 1) * step).toFixed(1) + ' ' + (base - r() * amp * 0.2).toFixed(1);
      caps += '<path d="M' + (px - 12).toFixed(1) + ' ' + (py + 14).toFixed(1) + ' L' + px.toFixed(1) + ' ' + py.toFixed(1) +
              ' L' + (px + 12).toFixed(1) + ' ' + (py + 14).toFixed(1) + ' L' + (px + 4).toFixed(1) + ' ' + (py + 10).toFixed(1) +
              ' L' + (px - 3).toFixed(1) + ' ' + (py + 16).toFixed(1) + ' Z" fill="#F4F7FF" opacity=".9"/>';
    }
    return { d: d + ' L' + W + ' ' + H + ' Z', caps: caps };
  }

  function skyline(r, base, color, night){
    var g = '', x = 0;
    while (x < W) {
      var w = 18 + r() * 30, h = 25 + r() * 70;
      g += '<rect x="' + x.toFixed(1) + '" y="' + (base - h).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (h + 60) + '" fill="' + color + '"/>';
      if (night) {
        for (var wy = base - h + 6; wy < base - 4; wy += 9)
          for (var wx = x + 4; wx < x + w - 4; wx += 7)
            if (r() > 0.55) g += '<rect class="sc-window" x="' + wx.toFixed(1) + '" y="' + wy.toFixed(1) + '" width="3" height="4" fill="#FFD98A"/>';
      }
      x += w + 2 + r() * 4;
    }
    return g;
  }

  function trees(r, base, color, n, kind){
    var g = '';
    for (var i = 0; i < n; i++) {
      var x = r() * W, s = 0.6 + r() * 0.7;
      if (kind === 'palm') {
        g += '<g transform="translate(' + x.toFixed(1) + ' ' + base + ') scale(' + s.toFixed(2) + ')">' +
             '<path d="M0 0 Q4 -30 2 -55" stroke="#6B4B2A" stroke-width="4" fill="none"/>' +
             '<path d="M2 -55 q-20 -6 -30 6 M2 -55 q20 -6 30 6 M2 -55 q-12 -16 -26 -12 M2 -55 q12 -16 26 -12" stroke="' + color + '" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
      } else if (kind === 'acacia') {
        g += '<g transform="translate(' + x.toFixed(1) + ' ' + base + ') scale(' + s.toFixed(2) + ')">' +
             '<path d="M0 0 L0 -26 M0 -20 L-8 -30 M0 -22 L9 -31" stroke="#5B3F25" stroke-width="3" fill="none"/>' +
             '<ellipse cx="0" cy="-33" rx="26" ry="7" fill="' + color + '"/></g>';
      } else if (kind === 'pine') {
        g += '<path transform="translate(' + x.toFixed(1) + ' ' + base + ') scale(' + s.toFixed(2) + ')" d="M0 -46 L12 -18 L6 -18 L16 0 L-16 0 L-6 -18 L-12 -18 Z" fill="' + color + '"/>';
      } else {
        g += '<circle cx="' + x.toFixed(1) + '" cy="' + (base - 10 * s).toFixed(1) + '" r="' + (14 * s).toFixed(1) + '" fill="' + color + '"/>';
      }
    }
    return g;
  }

  function water(y, c1, c2){
    return '<rect x="0" y="' + y + '" width="' + W + '" height="' + (H - y) + '" fill="url(#wat' + uid + ')"/>' +
      '<defs><linearGradient id="wat' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
      '<g class="sc-waves" opacity=".35">' +
      '<path d="M-40 ' + (y + 8) + ' q20 -5 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-width="1.5" fill="none"/>' +
      '<path d="M-20 ' + (y + 20) + ' q20 -5 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-width="1.2" fill="none"/></g>';
  }

  var uid = 0;
  function paint(theme, time, seed){ uid++;
    theme = LAND[theme] ? theme : 'hills';
    time = SKIES[time] ? time : 'day';
    if (theme === 'space') time = 'space';
    var r = rng((seed || 'x') + theme + time);
    var sky = SKIES[time], L = LAND[theme];
    var dark = (time === 'night' || time === 'space');
    var s = '<svg class="scene-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
    s += '<defs><linearGradient id="sky' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky[0] + '"/><stop offset=".6" stop-color="' + sky[1] + '"/><stop offset="1" stop-color="' + sky[2] + '"/></linearGradient>' +
         '<radialGradient id="glow' + uid + '"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".9"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></radialGradient></defs>';
    s += '<rect width="' + W + '" height="' + H + '" fill="url(#sky' + uid + ')"/>';

    /* stars */
    if (dark || time === 'dusk') {
      var n = dark ? 60 : 18;
      for (var i = 0; i < n; i++)
        s += '<circle class="sc-star" style="animation-delay:' + (r() * 4).toFixed(2) + 's" cx="' + (r() * W).toFixed(1) + '" cy="' + (r() * H * 0.55).toFixed(1) + '" r="' + (0.5 + r() * 1.2).toFixed(2) + '" fill="#fff"/>';
    }
    /* aurora over snow or ice at night */
    if (time === 'night' && (theme === 'snow' || theme === 'ice')) {
      s += '<g class="sc-aurora" opacity=".55"><path d="M-20 70 C60 20 120 90 200 40 S330 60 420 20 L420 60 C330 100 260 70 200 90 S60 70 -20 110 Z" fill="#5BF2B4"/>' +
           '<path d="M-20 50 C80 10 160 70 240 30 S360 40 420 10 L420 30 C340 70 260 50 220 70 S80 50 -20 80 Z" fill="#7FA8FF" opacity=".6"/></g>';
    }
    /* sun / moon / earth */
    if (theme === 'space') {
      s += '<circle cx="320" cy="390" r="260" fill="#2C6FD1"/><path d="M80 300 C140 250 220 240 260 180 C300 230 360 240 420 230 L420 400 L60 400 Z" fill="#3FA06A" opacity=".8"/>' +
           '<circle cx="320" cy="390" r="262" fill="none" stroke="#9CD3FF" stroke-width="6" opacity=".5"/>';
      s += '<circle cx="70" cy="50" r="16" fill="#F2F2F2"/><circle cx="64" cy="46" r="4" fill="#D6D6D6"/><circle cx="75" cy="56" r="3" fill="#D6D6D6"/>';
    } else if (dark) {
      s += '<circle cx="236" cy="80" r="38" fill="url(#glow' + uid + ')" opacity=".5"/><circle cx="236" cy="80" r="15" fill="#FFF6DA"/><circle cx="242" cy="76" r="13" fill="' + sky[0] + '" opacity=".9"/>';
    } else {
      var sy = time === 'day' ? 80 : 120, sx = time === 'day' ? 236 : 320;
      s += '<circle cx="' + sx + '" cy="' + sy + '" r="60" fill="url(#glow' + uid + ')"/><circle cx="' + sx + '" cy="' + sy + '" r="20" fill="' + (time === 'day' ? '#FFE27A' : '#FFB45E') + '"/>';
    }
    /* clouds */
    if (!dark && theme !== 'space') {
      for (var c = 0; c < 3; c++) {
        var cx = r() * W, cy = 20 + r() * 50, k = 0.7 + r() * 0.6;
        s += '<g class="sc-cloud" style="animation-duration:' + (50 + r() * 40).toFixed(0) + 's;animation-delay:-' + (r() * 40).toFixed(0) + 's" opacity=".85">' +
             '<g transform="translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ') scale(' + k.toFixed(2) + ')"><ellipse cx="0" cy="0" rx="26" ry="9" fill="#fff"/><ellipse cx="-10" cy="-6" rx="12" ry="9" fill="#fff"/><ellipse cx="9" cy="-8" rx="14" ry="11" fill="#fff"/></g></g>';
      }
    }

    /* far layer */
    var shade = dark ? 'filter="brightness(.55)"' : '';
    switch (theme) {
      case 'mountain': case 'snow': case 'ice': case 'volcano': {
        var p = peakPath(r, 150, 95, 5);
        s += '<path d="' + p.d + '" fill="' + L.far + '" ' + shade + '/>' + (theme !== 'volcano' ? p.caps : '');
        if (theme === 'volcano') s += '<path d="M150 160 L205 60 L225 60 L280 160 Z" fill="#3A2C38"/><path d="M205 60 L225 60 L232 72 L198 72 Z" fill="#FF6A3D"/>' +
          '<g class="sc-smoke" opacity=".6"><circle cx="215" cy="45" r="10" fill="#8A8190"/><circle cx="224" cy="30" r="13" fill="#8A8190"/><circle cx="212" cy="14" r="15" fill="#8A8190"/></g>';
        break;
      }
      case 'city':
        s += '<g opacity="' + (dark ? '1' : '.55') + '" ' + shade + '>' + skyline(r, 165, L.far, false) + '</g>';
        break;
      case 'canyon':
        s += '<path d="M0 220 L0 110 L60 110 L70 95 L140 95 L150 120 L230 120 L240 85 L320 85 L330 105 L400 105 L400 220 Z" fill="' + L.far + '"/>' +
             '<path d="M0 135 L400 130" stroke="#E08A5A" stroke-width="3" opacity=".5"/><path d="M0 150 L400 147" stroke="#8E3A22" stroke-width="3" opacity=".4"/>';
        break;
      case 'space':
        break;
      default:
        s += '<path d="' + hillPath(r, 150, 45, 70) + '" fill="' + L.far + '" ' + shade + '/>';
    }

    /* near layer */
    switch (theme) {
      case 'sea':
        s += water(150, L.far, L.near) + '<path d="M0 220 L0 196 Q100 186 200 196 T400 192 L400 220 Z" fill="' + L.ground + '"/>';
        break;
      case 'island':
        s += water(145, '#4FC1C9', L.near) + '<path d="M120 220 Q170 168 260 176 Q330 182 360 220 Z" fill="' + L.ground + '"/>' + trees(r, 182, '#2E8B57', 3, 'palm');
        break;
      case 'river':
        s += '<path d="' + hillPath(r, 175, 20, 80) + '" fill="' + L.near + '" ' + shade + '/>' + water(185, '#4E9BD1', '#2F6FA6');
        break;
      case 'city':
        s += '<g>' + skyline(r, 190, L.near, dark) + '</g><rect y="190" width="' + W + '" height="30" fill="' + L.ground + '"/>';
        break;
      case 'desert':
        s += '<path d="' + hillPath(r, 185, 25, 120) + '" fill="' + L.near + '"/><path d="M0 220 L0 200 Q200 188 400 202 L400 220 Z" fill="' + L.ground + '"/>';
        break;
      case 'savanna':
        s += '<rect y="178" width="' + W + '" height="42" fill="' + L.ground + '"/>' + trees(r, 182, '#4E6B2E', 4, 'acacia');
        break;
      case 'forest': case 'jungle':
        s += trees(r, 175, L.near, 16, theme === 'forest' ? 'pine' : 'round') + '<rect y="185" width="' + W + '" height="35" fill="' + L.ground + '"/>';
        break;
      case 'snow': case 'ice':
        s += '<path d="' + hillPath(r, 188, 18, 100) + '" fill="' + L.near + '"/><rect y="200" width="' + W + '" height="20" fill="' + L.ground + '"/>';
        if (theme === 'ice') s += water(196, '#5E9BD6', '#3D78B8') + '<path d="M40 200 L60 176 L92 182 L104 200 Z M270 200 L290 170 L318 168 L336 200 Z" fill="#F4F9FF"/>';
        for (var f = 0; f < 26; f++)
          s += '<circle class="sc-snow" style="animation-delay:-' + (r() * 8).toFixed(2) + 's;animation-duration:' + (6 + r() * 6).toFixed(1) + 's" cx="' + (r() * W).toFixed(1) + '" cy="' + (-10 - r() * 40).toFixed(1) + '" r="' + (0.8 + r() * 1.6).toFixed(2) + '" fill="#fff"/>';
        break;
      case 'space':
        s += '<rect x="140" y="150" width="120" height="16" rx="4" fill="#C9D3E8"/><rect x="60" y="140" width="70" height="36" fill="#2C4A8C" stroke="#9FB3D9"/>' +
             '<rect x="270" y="140" width="70" height="36" fill="#2C4A8C" stroke="#9FB3D9"/><rect x="180" y="132" width="40" height="52" rx="6" fill="#E2E8F4"/>';
        break;
      default:
        s += '<path d="' + hillPath(r, 185, 22, 90) + '" fill="' + L.near + '" ' + shade + '/><rect y="198" width="' + W + '" height="22" fill="' + L.ground + '"/>';
    }
    if (dark && theme !== 'space') s += '<rect width="' + W + '" height="' + H + '" fill="#0A0830" opacity=".18"/>';
    return s + '</svg>';
  }

export { paint };
