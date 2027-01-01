SHAPES = [{"n":"Rocky","c":"#49A45A","d":"M48 760C70 470 195 95 470 55C740 95 850 470 852 760H48Z","e":[[340,300],[560,295]],"r":[116,120,84,88],"hp":["M256 330Q340 210 424 330","M476 325Q560 205 644 325"],"sl":["M256 300Q340 370 424 300","M476 295Q560 365 644 295"],"b":[450,590,42,70],"o":{"hat":"","ear":"","eye":"","neck":""}},{"n":"Tide","c":"#34A49C","d":"M36 760C50 480 90 260 180 150C240 70 310 40 380 70C420 30 480 20 520 70C590 40 660 70 720 150C810 260 850 480 864 760H36Z","e":[[300,280],[600,280]],"r":[130,88,90,60],"hp":["M206 310Q300 190 394 310","M506 310Q600 190 694 310"],"sl":["M206 280Q300 350 394 280","M506 280Q600 350 694 280"],"b":[450,520,120,36],"o":{"hat":"translate(-70 -46) scale(1.15 1.02)","ear":"translate(60 -20)","eye":"translate(-135 25) scale(1.3 .86)","neck":"translate(0 0)"}},{"n":"Ember","c":"#E87630","d":"M110 760C100 540 140 360 220 240C280 150 350 70 420 28C445 8 470 18 455 70C500 40 560 80 610 150C690 260 760 420 790 760H110Z","e":[[355,310],[525,300]],"r":[92,128,66,94],"hp":["M289 340Q355 220 421 340","M459 330Q525 210 591 330"],"sl":["M289 310Q355 380 421 310","M459 300Q525 370 591 300"],"b":[455,540,28,100],"o":{"hat":"translate(74 34) scale(.79)","ear":"translate(-105 50)","eye":"translate(74 -7) scale(.81 1.05)","neck":"translate(66 60) scale(.85 .93)"}},{"n":"Bloom","c":"#E980A5","d":"M80 760C55 560 95 400 160 300C90 240 70 150 160 120C180 50 270 20 360 80C410 15 490 15 540 80C630 20 720 50 740 120C830 150 810 240 740 300C805 400 845 560 820 760H80Z","e":[[345,320],[555,320]],"r":[108,112,78,82],"hp":["M267 350Q345 230 423 350","M477 350Q555 230 633 350"],"sl":["M267 320Q345 390 423 320","M477 320Q555 390 633 320"],"b":[450,560,34,34],"o":{"hat":"translate(-20 0) scale(1)","ear":"translate(30 10)","eye":"translate(9 37) scale(.98 .95)","neck":"translate(18 10) scale(.96 1)"}}];

rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

mixc = (a, b, t) => { const p = this.rgb(a), q = this.rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

lum = (h) => { const [r, g, b] = this.rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

con = (a, b) => { const x = this.lum(a), y = this.lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

until = (c, to, bg, min) => { let o = c; for (let t = 0.04; this.con(o, bg) < min && t <= 1; t += 0.04) o = this.mixc(c, to, t); return o; };

paint = (c, dark) => {
  if (dark) c = this.until(c, '#ffffff', '#1c1c1a', 2.4);
  const bs = dark ? '#161615' : '#ffffff', a = dark ? [0.14, 0.19, 0.27] : [0.1, 0.125, 0.19];
  return '--ac:' + c + ';--mb:' + c + ';--mbl:' + this.mixc('#ffffff', c, 0.19) + ';--onac:' + (this.con(c, '#0a0a0a') >= 4.5 ? '#0a0a0a' : '#ffffff') + ';--acs:' + (dark ? this.until(c, '#ffffff', '#1c1c1a', 3) : this.until(c, '#000000', '#f7f7f2', 2.85)) + ';--acd:' + this.until(c, '#000000', '#ffffff', 4.6) + ';--at0:' + this.mixc(bs, c, a[0]) + ';--at1:' + this.mixc(bs, c, a[1]) + ';--at2:' + this.mixc(bs, c, a[2]) + ';';
};

skin = () => { setTimeout(() => this.dress(), 0); const l = this.look(), c = l.c || this.SHAPES[l.k].c, dark = this.isDark(); return c === '#49A45A' && !dark ? '' : this.paint(c, dark); };

dress = () => {
  this.pics();
  const k = this.look().k;
  (this.root || document).querySelectorAll('svg[viewBox="0 0 900 760"]').forEach((svg) => {
    const own = svg.getAttribute('data-own'), w = own === null ? k : +own;
    if (own === 'x' || +(svg.getAttribute('data-k') || 0) === w) return;
    const S = this.SHAPES[w], bo = svg.querySelector('.bo'), set = (el, o) => { if (el) Object.keys(o).forEach((n) => el.setAttribute(n, o[n])); };
    set(bo.querySelector('path'), { d: S.d });
    svg.querySelectorAll('.ey').forEach((g, i) => { const e = S.e[i], q = g.querySelectorAll('ellipse'); g.dataset.x = e[0]; g.dataset.y = e[1]; g.removeAttribute('transform'); set(q[0], { cx: e[0], cy: e[1], rx: S.r[0], ry: S.r[1] }); set(q[1], { cx: e[0], cy: e[1], rx: S.r[2], ry: S.r[3] }); });
    svg.querySelectorAll('.hp path').forEach((p, i) => set(p, { d: S.hp[i] }));
    svg.querySelectorAll('.sl path').forEach((p, i) => set(p, { d: S.sl[i] }));
    set(svg.querySelector('.be'), { cx: S.b[0], cy: S.b[1], rx: S.b[2], ry: S.b[3] });
    svg.querySelectorAll('.ou').forEach((g) => g.setAttribute('transform', S.o[g.getAttribute('data-o')]));
    svg.setAttribute('data-k', w);
  });
};

look = () => { let o = {}; if (this.pin) o = this.pin; else { try { o = JSON.parse(sessionStorage.getItem('brinnLook') || '{}'); } catch (e) {} } if (this.draft) o = { ...o, ...this.draft }; return { k: o.k || 0, c: o.c || '', d: o.d || 'light', n: o.n || '' }; };

keep = (o) => { try { const l = this.look(); sessionStorage.setItem('brinnLook', JSON.stringify({ ...l, ...o })); const b = new BroadcastChannel('brinnLook'); b.postMessage(1); b.close(); } catch (e) {} };

bkRead = () => { try { return JSON.parse(sessionStorage.getItem('brinnPath') || '[]'); } catch (e) { return []; } };

bkFrom = (me, d, out) => { const st = this.bkRead(); if (st[st.length - 1] === me) st.pop(); else if (st[st.length - 2] === me) st.splice(-2); const day = /^Day(\d+|Sunday|Monday|Tuesday)(Phone)?$/, add = /^(Add\w+|EarlyAdd|SecondAdd|DidntHear|DontKnow|AskAnswer|MicOff|PhotosOff|LimitReached)$/; while (st.length && ((out && add.test(st[st.length - 1])) || (day.test(me) && day.test(st[st.length - 1])))) st.pop(); return (st[st.length - 1] || d) + '.dc.html'; };

setRoot = (el) => { this.root = el; };

componentDidMount() { this.fullMount(); this.onIn = (e) => { const k = e.target && e.target.getAttribute && e.target.getAttribute('data-in'); if (k) { this.tx[k] = e.target.value; this.typed(k, e.target.value); } }; window.addEventListener('input', this.onIn, true); }

voStart = (w) => { clearInterval(this.voI); clearTimeout(this.voE); this.vo0 = Date.now(); this.setState({ voM: 'rec', voWd: w, voP: false }); const tick = () => { const e = this.root && this.root.querySelector('[data-vt]'); if (e) e.textContent = this.voF(Math.floor((Date.now() - this.vo0) / 1000)); }; setTimeout(tick, 0); this.voI = setInterval(tick, 250); };

voVals = (s) => { const note = s.voM === 'note'; return { voR: s.voM === 'rec' ? '' : 'display:none', voN: note ? '' : 'display:none', voH: note ? 'height:48px' : 'height:72px', voStop: () => { clearInterval(this.voI); this.setState({ voM: 'note', voS: Math.max(1, Math.round((Date.now() - this.vo0) / 1000)) }); }, voX: () => this.setState(this.voOff()), voRm: () => this.setState(this.voOff()), voT: this.voF(s.voS), voPl: () => { clearTimeout(this.voE); if (!s.voP) this.voE = setTimeout(() => this.setState({ voP: false }), s.voS * 1000); this.setState({ voP: !s.voP }); }, voPlL: s.voP ? 'Pause voice note' : 'Play voice note', voPa: s.voP ? 'display:none' : 'display:block', voPb: s.voP ? 'display:block' : 'display:none', voPw: s.voP ? 'width:164px;transition:width ' + s.voS + 's linear' : 'width:0', voCk: () => this.setState({ voC: !s.voC }), voCa: s.voC ? 'true' : 'false', voCb: s.voC ? 'background:var(--acs)' : 'border:1.5px solid var(--mu);background:var(--sf)', voCi: s.voC ? 'display:block' : 'display:none', voW: s.voWd, voWv: s.voC ? '' : 'display:none' }; };

shVals = (s) => { const t = s.shTx.trim(); const q = t.endsWith('?'); return { shOpen: () => { this.setState({ shO: true, shSv: false }); setTimeout(() => { const b = this.root && this.root.querySelector('[data-shbox]'); if (b) b.focus(); }, 80); }, shOpenTalk: () => { this.setState({ shO: true, shSv: false }); this.voStart('Coffee with Bilal went well. I feel good about it.'); }, shOpenPhoto: () => this.setState({ shO: true, shSv: false, atP: true }), shClose: () => this.setState({ ...this.voOff(), voC: false, shO: false, shMd: '', shTx: '', atP: false, atF: false, shSv: false }), shVis: s.shO ? '' : 'display:none', ...this.voVals(s), ...this.atVals(s), shForm: s.shSv || s.voM === 'rec' ? 'display:none' : '', shDone: s.shSv ? '' : 'display:none', shTx: s.shTx, shTyp: (e) => this.setState({ shTx: e.target.value, ...(e.target.value.trim() ? {} : { shMd: '' }) }), shIsQ: t && q ? 'display:flex' : 'display:none', shIsN: (t && !q) || (!t && (s.atP || s.atF || s.voM === 'note')) ? 'display:flex' : 'display:none', shSave: () => { this.kpAdd(s, t || (s.voM === 'note' ? s.voWd : '')); this.setState({ shSv: true }); }, ...this.shKd(s, t || (s.voM === 'note' ? s.voWd : ''), s.atP || s.atF || s.voM === 'note'), shTalk: () => this.voStart('Remind me to call Hina this weekend.'), shPhoto: () => this.setState({ atP: true }), shFile: () => this.setState({ atF: true }) }; };

pics = () => { let g = {}; try { g = JSON.parse(sessionStorage.getItem('brinnSet') || '{}'); } catch (e) {} (this.root || document).querySelectorAll('[data-pfp]').forEach((el) => { const on = g.pic ? g.pic === 'p' : el.getAttribute('data-pfp') === '1', l = el.querySelector('.pl'); el.querySelector('.pi').style.display = on ? 'block' : 'none'; l.style.display = on ? 'none' : 'block'; l.textContent = (g.nu || 'Zara')[0].toUpperCase(); }); };