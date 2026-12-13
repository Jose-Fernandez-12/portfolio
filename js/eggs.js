/* Easter egg: mini terminal escondida.
   Se abre escribiendo "jf" (o pulsando ~) en cualquier parte de la página,
   o tocando 5 veces el "JF" de la cabecera en el móvil.
   Lo cargan index.html y en/index.html; el idioma sale de <html lang>. */
(() => {
  const EN = document.documentElement.lang === 'en';
  const EMAIL = 'josefernandez012571@gmail.com';
  const GH = 'https://github.com/Jose-Fernandez-12';
  const LI = 'https://linkedin.com/in/jose-fernandez-llanos';
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TOUCH = matchMedia('(hover: none), (pointer: coarse)').matches;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
  const t = (es, en) => EN ? en : es;
  // filas clave/valor: el valor se ajusta en su columna, así no se rompe en pantallas estrechas
  const kv = rows => `<div class="eg-kv">${rows.map(([k, v]) => `<span class="eg-k">${k}</span><span>${String(v).replace(/ · /g, '\u00a0· ')}</span>`).join('')}</div>`;

  const PROJECTS = [
    ['colmena', 'rust · tauri', t('varios agentes de IA sobre un mismo repo', 'several AI agents on one repo'), 'colmena'],
    ['orquestaflow', 'typescript · node', t('procesos repetitivos en un lienzo de nodos', 'repetitive processes on a node canvas'), 'OrquestaFlow'],
    ['daily-sense', 'flutter', t('diario emocional privado', 'private mood journal'), 'daily_sense'],
    ['finanzas', 'flutter', t('mis finanzas, a mi manera', 'my finances, my way'), 'Finanzas-Gastos'],
    ['task-flow', 'flutter', t('tareas, sin más', 'to-dos, nothing else'), 'Task_Flow'],
    ['comics-geek', 'rails', t('mi primera api seria', 'my first serious api'), 'comics_geek_backend'],
  ];

  const COMMANDS = {
    help: () => (t('comandos disponibles:', 'available commands:') + kv([
      ['<b>whoami</b>', t('quién soy', 'who I am')],
      [t('<b>ls proyectos</b>', '<b>ls projects</b>'), t('lo que he construido', "what I've built")],
      ['<b>stack</b>', t('con qué trabajo', 'what I work with')],
      ['<b>cat gym.txt</b>', t('lo que hago fuera del código', 'what I do off the clock')],
      ['<b>run orquestaflow</b>', t('ejecuta un flujo de ejemplo', 'runs a sample flow')],
      [t('<b>contacto</b>', '<b>contact</b>'), t('cómo encontrarme', 'where to find me')],
      [t('<b>sudo contratar</b>', '<b>sudo hire</b>'), t('ya sabes', 'you know')],
      ['<b>clear</b> · <b>exit</b>', t('limpiar · cerrar', 'clear · close')],
    ])),

    whoami: () => t(
`jose fernandez — backend developer, barranquilla, colombia
si algo se repite, lo automatizo. si algo falla, busco por qué.
siempre aprendiendo algo.`,
`jose fernandez — backend developer, barranquilla, colombia
if something repeats, I automate it. if something breaks, I find out why.
always learning something.`),

    ls: (args) => {
      if (args[0] && !['proyectos', 'projects', '-la', '-l'].includes(args[0]))
        return t(`ls: ${esc(args[0])}: no existe ese directorio`, `ls: ${esc(args[0])}: no such directory`);
      return kv(PROJECTS.map(([n, s, d, repo]) =>
        [link(`${GH}/${repo}`, n), `${d} <span class="eg-dim">· ${s}</span>`]));
    },

    stack: () => kv([
      [t('lenguajes', 'languages'), 'ruby · python · typescript · rust · dart · java'],
      ['backend', 'rails · node · express · rest · graphql'],
      [t('front / app', 'front / app'), 'react · flutter · tauri'],
      [t('datos', 'data'), 'sql server · postgresql · mysql · sqlite · mongodb'],
      [t('tiempo real', 'real time'), 'websockets · socket.io'],
      [t('automatización', 'automation'), 'python · selenium'],
      ['testing', 'rspec · jest · postman'],
      ['devops', 'docker · git · ci/cd'],
    ]),

    cat: (args) => {
      const f = (args[0] || '').toLowerCase();
      if (f === 'gym.txt') return t(
`entreno fuerza con pesas desde hace un par de años.
cuando cierro el portátil, me voy al gym: es mi manera de desconectar.`,
`I've been doing strength training with weights for a couple of years.
when I close the laptop, I head to the gym: it's how I switch off.`);
      if (!f) return t('cat: falta el archivo. prueba con gym.txt', 'cat: missing file. try gym.txt');
      return t(`cat: ${esc(f)}: no existe. prueba con gym.txt`, `cat: ${esc(f)}: not found. try gym.txt`);
    },

    run: (args) => {
      if ((args[0] || '').toLowerCase() !== 'orquestaflow')
        return t('run: ¿qué ejecuto? prueba con <b>run orquestaflow</b>', 'run: run what? try <b>run orquestaflow</b>');
      return runFlow();
    },

    contacto: () => kv([
      ['email', `<a href="mailto:${EMAIL}">${EMAIL}</a>`],
      ['github', link(GH, 'github.com/Jose-Fernandez-12')],
      ['linkedin', link(LI, 'linkedin.com/in/jose-fernandez-llanos')],
    ]),

    sudo: (args) => {
      const w = (args[0] || '').toLowerCase();
      if (['contratar', 'hire'].includes(w)) {
        setTimeout(() => { location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t('Hola Jose', 'Hi Jose'))}`; }, REDUCED ? 0 : 900);
        return t(
`[sudo] verificando permisos... <span class="eg-red">ok</span>
abriendo tu correo. gracias por llegar hasta aquí.`,
`[sudo] checking permissions... <span class="eg-red">ok</span>
opening your mail client. thanks for making it this far.`);
      }
      if (w === 'rm') return t('buen intento. el portafolio sigue aquí.', 'nice try. the portfolio is still here.');
      return t('sudo: prueba con <b>sudo contratar</b>', 'sudo: try <b>sudo hire</b>');
    },

    contratar: () => t('permiso denegado. prueba con <b>sudo contratar</b>', 'permission denied. try <b>sudo contratar</b>'),
    hire: () => t('permiso denegado. prueba con <b>sudo hire</b>', 'permission denied. try <b>sudo hire</b>'),
    rm: () => t('buen intento. el portafolio sigue aquí.', 'nice try. the portfolio is still here.'),
    pwd: () => '/home/jose/portfolio',
    date: () => new Date().toLocaleString(EN ? 'en-US' : 'es-CO', { timeZone: 'America/Bogota' }) + ' COT',
    echo: (args) => esc(args.join(' ')),
    clear: () => { out.innerHTML = ''; return null; },
    exit: () => { close(); return null; },
  };
  COMMANDS.ayuda = COMMANDS.help;
  COMMANDS.contact = COMMANDS.contacto;
  COMMANDS.dir = COMMANDS.ls;

  /* ---------- UI ---------- */
  const css = document.createElement('style');
  css.textContent = `
#eg{position:fixed;left:0;right:0;bottom:0;z-index:9500;height:min(62vh,520px);display:flex;flex-direction:column;
  background:#0b0b0c;color:#e8e6e1;border-top:3px solid var(--red,#ff2a14);font:13px/1.55 "JetBrains Mono",ui-monospace,monospace;
  box-shadow:0 -18px 40px rgba(0,0,0,.25);transform:translateY(100%);transition:transform .32s cubic-bezier(.2,.7,.3,1)}
#eg.on{transform:none}
#eg .eg-bar{display:flex;justify-content:space-between;align-items:center;padding:8px 14px;border-bottom:1px solid #2a2a2a;
  font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#8d8a84}
#eg .eg-bar button{background:none;border:1px solid #444;color:#e8e6e1;font:inherit;letter-spacing:.1em;padding:2px 8px;cursor:pointer}
#eg .eg-bar button:hover{background:var(--red,#ff2a14);border-color:var(--red,#ff2a14)}
#eg .eg-out{flex:1;overflow:auto;padding:12px 14px 4px;white-space:pre-wrap;word-break:break-word}
#eg .eg-out a{color:#e8e6e1;text-decoration:underline;text-decoration-color:var(--red,#ff2a14);text-underline-offset:3px}
#eg .eg-out a:hover{color:var(--red,#ff2a14)}
#eg .eg-red{color:var(--red,#ff2a14)}
#eg .eg-kv{display:grid;grid-template-columns:max-content 1fr;gap:2px 18px;padding:2px 0 2px 2ch}
#eg .eg-k{color:#8d8a84}
#eg .eg-k b,#eg .eg-k a{color:#e8e6e1}
#eg .eg-dim{color:#8d8a84}
#eg .eg-line{display:flex;gap:8px;align-items:center;padding:8px 14px 12px}
#eg .eg-ps{color:var(--red,#ff2a14);white-space:nowrap}
#eg input{flex:1;min-width:0;background:none;border:0;outline:0;color:#e8e6e1;font:inherit;caret-color:var(--red,#ff2a14)}
#eg .eg-node{display:inline-block;min-width:1ch}
#eg .eg-chips{display:none;flex-wrap:wrap;gap:6px;padding:10px 14px 2px;border-top:1px solid #2a2a2a}
#eg .eg-chips button{background:none;border:1px solid #444;color:#e8e6e1;font:inherit;font-size:12px;padding:5px 9px;cursor:pointer}
#eg .eg-chips button:active{background:var(--red,#ff2a14);border-color:var(--red,#ff2a14)}
#eg.mob{top:0;bottom:0;height:auto;border-top:0;box-shadow:none;font-size:12px}
#eg.mob .eg-chips{display:flex}
#eg.mob input{font-size:16px}
@media(prefers-reduced-motion:reduce){#eg{transition:none}}
header .sig{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.eg-hint{opacity:.55;cursor:pointer;background:none;border:0;color:inherit;font:inherit;letter-spacing:inherit;text-transform:inherit;padding:0}
.eg-hint:hover{opacity:1;color:var(--red,#ff2a14)}`;
  document.head.appendChild(css);

  const PS = 'jose@portfolio:~$';
  const box = document.createElement('div');
  box.id = 'eg';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'false');
  box.setAttribute('aria-label', t('Terminal', 'Terminal'));
  box.hidden = true;
  box.innerHTML = `
  <div class="eg-bar"><span>● ${t('terminal secreta', 'secret terminal')} — ${t('escribe', 'type')} help</span>
    <button type="button" aria-label="${t('Cerrar terminal', 'Close terminal')}">esc ✕</button></div>
  <div class="eg-out" aria-live="polite"></div>
  <div class="eg-chips" aria-label="${t('Comandos', 'Commands')}"></div>
  <form class="eg-line" autocomplete="off"><span class="eg-ps">${PS}</span>
    <input type="text" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="${t('Comando', 'Command')}"></form>`;
  document.body.appendChild(box);

  const out = box.querySelector('.eg-out');
  const input = box.querySelector('input');
  const form = box.querySelector('form');
  box.querySelector('.eg-bar button').addEventListener('click', () => close());

  const history = [];
  let hIdx = 0, lastFocus = null, greeted = false;

  function print(html) {
    const d = document.createElement('div');
    d.innerHTML = html;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
    return d;
  }

  function runFlow() {
    const steps = EN
      ? ['http · login', 'http · get token', 'sql · query orders', 'transform · clean data', 'excel · export report']
      : ['http · login', 'http · pedir token', 'sql · consultar pedidos', 'transform · limpiar datos', 'excel · exportar reporte'];
    const d = print(t('compilando flujo → grafo dirigido (5 nodos)', 'compiling flow → directed graph (5 nodes)'));
    let i = 0;
    const lines = steps.map(s => {
      const l = document.createElement('div');
      l.innerHTML = `  <span class="eg-node eg-dim">○</span> ${s}`;
      return l;
    });
    lines.forEach(l => d.appendChild(l));
    const done = () => {
      print(t(
        `<span class="eg-red">✓</span> flujo completado en 0.8 s. esto, pero de verdad: ${link(GH + '/OrquestaFlow', 'OrquestaFlow')}`,
        `<span class="eg-red">✓</span> flow finished in 0.8 s. the real thing: ${link(GH + '/OrquestaFlow', 'OrquestaFlow')}`));
      input.disabled = false; if (!mobile) input.focus();
    };
    const tick = () => {
      const n = lines[i].querySelector('.eg-node');
      n.textContent = '✓'; n.className = 'eg-node eg-red';
      out.scrollTop = out.scrollHeight;
      i++;
      if (i < lines.length) setTimeout(tick, REDUCED ? 0 : 260); else done();
    };
    input.disabled = true;
    setTimeout(tick, REDUCED ? 0 : 300);
    return null;
  }

  function exec(raw) {
    const line = raw.trim();
    print(`<span class="eg-ps">${PS}</span> ${esc(line)}`);
    if (!line) return;
    history.push(line); hIdx = history.length;
    const [cmd, ...args] = line.split(/\s+/);
    const fn = COMMANDS[cmd.toLowerCase()];
    const res = fn ? fn(args) : t(
      `${esc(cmd)}: comando no encontrado. escribe <b>help</b>`,
      `${esc(cmd)}: command not found. type <b>help</b>`);
    if (res) print(res);
  }

  form.addEventListener('submit', e => { e.preventDefault(); const v = input.value; input.value = ''; exec(v); });

  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && history.length) { e.preventDefault(); hIdx = Math.max(0, hIdx - 1); input.value = history[hIdx]; }
    else if (e.key === 'ArrowDown' && history.length) { e.preventDefault(); hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ''; }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const v = input.value.toLowerCase();
      const all = Object.keys(COMMANDS).concat(EN
        ? ['ls projects', 'cat gym.txt', 'run orquestaflow', 'sudo hire']
        : ['ls proyectos', 'cat gym.txt', 'run orquestaflow', 'sudo contratar']);
      const m = all.filter(c => c.startsWith(v));
      if (m.length === 1) input.value = m[0];
      else if (m.length > 1) print(m.join('   '));
    }
  });

  /* móvil: la terminal ocupa exactamente el área visible (por encima del teclado)
     y no abre el teclado sola; se usa con los botones de comandos o tocando la línea. */
  let mobile = false;
  const vv = window.visualViewport;
  function fit() {
    if (!mobile) return;
    // Android (interactive-widget=resizes-content): el teclado ya encoge la ventana,
    // y top:0/bottom:0 basta. iOS: el teclado tapa la página y hay que seguir al visualViewport.
    if (vv && innerHeight - vv.height > 1) {
      box.style.top = vv.offsetTop + 'px';
      box.style.bottom = 'auto';
      box.style.height = vv.height + 'px';
    } else {
      box.style.top = ''; box.style.bottom = ''; box.style.height = '';
    }
    out.scrollTop = out.scrollHeight;
  }
  const chips = box.querySelector('.eg-chips');
  (EN ? ['help', 'whoami', 'ls projects', 'stack', 'cat gym.txt', 'run orquestaflow', 'contact', 'sudo hire']
      : ['help', 'whoami', 'ls proyectos', 'stack', 'cat gym.txt', 'run orquestaflow', 'contacto', 'sudo contratar'])
    .forEach(c => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = c;
      b.addEventListener('click', () => { if (!input.disabled) exec(c); });
      chips.appendChild(b);
    });

  function open() {
    if (!box.hidden && box.classList.contains('on')) { if (!mobile) input.focus(); return; }
    lastFocus = document.activeElement;
    mobile = TOUCH || innerWidth <= 700;
    box.classList.toggle('mob', mobile);
    if (mobile) {
      document.documentElement.style.overflow = 'hidden';
      fit();
      if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
      addEventListener('resize', fit);
    } else { box.style.top = ''; box.style.bottom = ''; box.style.height = ''; }
    box.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('on')));
    if (!greeted) {
      greeted = true;
      print(t(
        mobile ? `encontraste la terminal. toca un comando de abajo o escribe <b>help</b>.`
               : `encontraste la terminal. escribe <b>help</b> para ver qué puedes hacer.`,
        mobile ? `you found the terminal. tap a command below or type <b>help</b>.`
               : `you found the terminal. type <b>help</b> to see what you can do.`));
    }
    if (!mobile) setTimeout(() => input.focus(), REDUCED ? 0 : 120);
  }

  function close() {
    box.classList.remove('on');
    input.blur();
    if (mobile) {
      document.documentElement.style.overflow = '';
      if (vv) { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); }
      removeEventListener('resize', fit);
    }
    setTimeout(() => { box.hidden = true; }, REDUCED ? 0 : 320);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- disparadores ---------- */
  let buf = '';
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !box.hidden) { close(); return; }
    if (e.target === input || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
    if (e.key === '~' || e.key === '`') { e.preventDefault(); open(); return; }
    if (e.key.length === 1) {
      buf = (buf + e.key.toLowerCase()).slice(-2);
      if (buf === 'jf') { buf = ''; open(); }
    }
  });

  // móvil: 5 toques en el "JF" de la cabecera
  const sig = document.querySelector('header .sig');
  if (sig) {
    let taps = 0, timer;
    sig.style.cursor = 'pointer';
    sig.addEventListener('dblclick', e => e.preventDefault());
    sig.addEventListener('click', () => {
      taps++; clearTimeout(timer);
      timer = setTimeout(() => { taps = 0; }, 1500);
      if (taps >= 5) { taps = 0; open(); }
    });
  }

  // pista discreta en el footer
  const footer = document.querySelector('footer');
  if (footer) {
    const hint = document.createElement('button');
    hint.type = 'button';
    hint.className = 'eg-hint';
    hint.textContent = TOUCH ? t('psst: toca jf 5 veces', 'psst: tap jf 5 times') : t('psst: escribe jf', 'psst: type jf');
    hint.addEventListener('click', open);
    footer.appendChild(hint);
  }
})();
