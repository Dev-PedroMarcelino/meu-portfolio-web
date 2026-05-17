/* ================================================================
   script.js — Lógica e configurações do portfólio
================================================================ */

/* ================================================================
   ⚡ SKILLS — EDITE AQUI
   
   Campos:
   - name   : nome da habilidade (aparece no card)
   - level  : porcentagem de domínio de 0 a 100
   - label  : texto descritivo do nível
   - dots   : pontos preenchidos (de 5)
   
   Para ADICIONAR uma skill, copie um objeto { } e cole na lista.
================================================================ */
const SKILLS_DATA = [
  { name: 'Java',        level: 45,  label: 'em aprendizado - intermediário',      dots: 3 },
  { name: 'C',           level: 60,  label: 'Intermediário',  dots: 4 },
  { name: 'JavaScript',  level: 55,  label: 'Intermediário',  dots: 4 },
  { name: 'SQL',         level: 55,  label: 'Intermediário',  dots: 4 },
  {name: 'HTML/CSS',         level: 65,  label: 'Intermediário',  dots: 4 },
  {name: 'Git',         level: 50,  label: 'Intermediário',  dots: 3 },
  {name: 'Firestore',         level: 75,  label: 'Intermediário',  dots: 4 },
  {name: 'APIs',         level: 55,  label: 'Intermediário',  dots: 3 },


  // ⚡ Adicione mais abaixo:
  // { name: 'Python',      level: 25,  label: 'Iniciante',     dots: 1 },
  // { name: 'Spring Boot', level: 20,  label: 'Aprendendo',    dots: 1 },
  // { name: 'Git',         level: 65,  label: 'Intermediário', dots: 3 },
];

/* ================================================================
   ⚡ STACK — EDITE AQUI
   
   Campos:
   - name  : nome da tecnologia (texto exibido)
   - icon  : classe do ícone devicons → https://devicon.dev
   - level : badge de nível (deixe "" para não exibir)
   
   Para ADICIONAR, copie um objeto { } e cole na lista.
================================================================ */
const STACK_DATA = [
  { name: 'Java',        icon: 'devicon-java-plain colored',        level: 'iniciante'     },
  { name: 'C',           icon: 'devicon-c-plain colored',            level: 'intermediário' },
  { name: 'JavaScript',  icon: 'devicon-javascript-plain colored',   level: 'intermediário' },
  { name: 'SQL',         icon: 'devicon-mysql-plain colored',        level: 'intermediário' },
    { name: 'GitHub',      icon: 'devicon-github-original colored',    level: 'Intermediário'              },
  { name: 'Firestore',         icon: 'devicon-firebase-plain colored',          level: ''              },
  { name: 'Eclipse IDE',       icon: 'devicon-eclipse-plain colored',        level: ''              },
  { name: 'VS Code',     icon: 'devicon-vscode-plain colored',       level: ''              },
  { name: 'Gemini API',     icon: 'devicon-google-plain colored',       level: ''              },
  
  // ⚡ Adicione mais abaixo:
  // { name: 'Spring',      icon: 'devicon-spring-plain colored',      level: 'aprendendo'   },
  // { name: 'Docker',      icon: 'devicon-docker-plain colored',      level: 'aprendendo'   },
  // { name: 'Node.js',     icon: 'devicon-nodejs-plain colored',      level: 'básico'       },
  // { name: 'PostgreSQL',  icon: 'devicon-postgresql-plain colored',  level: 'intermediário'},
];

/* ================================================================
   FOTO — nome do arquivo na mesma pasta do index.html
   ⚡ Renomeie seu arquivo e atualize o valor abaixo se necessário
================================================================ */
const PHOTO_SRC = 'perfil.png';

/* ================================================================
   RENDERIZAÇÃO — não precisa editar abaixo desta linha
================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Foto --- */
  const img = document.getElementById('hero-photo');
  if (img) img.src = PHOTO_SRC;

  renderSkills();
  renderStack();
  initCursor();
  initProgressBar();
  initReveal();
  initSkillBars();

});

/* ----------------------------------------------------------------
   Render Skills
---------------------------------------------------------------- */
function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;
  container.innerHTML = SKILLS_DATA.map(s => `
    <div class="skill-item">
      <div class="skill-header">
        <span class="skill-name">${s.name}</span>
        <span class="skill-level-label">${s.label}</span>
      </div>
      <div class="skill-bar-track">
        <div class="skill-bar-fill" data-target="${s.level}"></div>
      </div>
      <div class="skill-level-dots">
        ${[1,2,3,4,5].map(d => `<div class="dot ${d <= s.dots ? 'filled' : ''}"></div>`).join('')}
      </div>
    </div>
  `).join('');
}

/* ----------------------------------------------------------------
   Render Stack
---------------------------------------------------------------- */
function renderStack() {
  const container = document.getElementById('stack-container');
  if (!container) return;
  container.innerHTML = STACK_DATA.map(s => `
    <div class="stack-item">
      <i class="${s.icon}"></i>
      <span class="stack-label">${s.name}</span>
      ${s.level ? `<span class="stack-badge">${s.level}</span>` : ''}
    </div>
  `).join('');
}

/* ----------------------------------------------------------------
   Cursor customizado
---------------------------------------------------------------- */
function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });
  document.querySelectorAll('a, button, .stack-item, .projeto-card, .formacao-card, .stat-item').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expanded'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expanded'));
  });
}

/* ----------------------------------------------------------------
   Barra de progresso no scroll
---------------------------------------------------------------- */
function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const el  = document.documentElement;
    const pct = (el.scrollTop || document.body.scrollTop) / (el.scrollHeight - el.clientHeight) * 100;
    bar.style.width = pct + '%';
  });
}

/* ----------------------------------------------------------------
   Reveal elements on scroll + contador animado
---------------------------------------------------------------- */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        setTimeout(() => { bar.style.width = bar.dataset.target + '%'; }, 200);
      });
      entry.target.querySelectorAll('[data-count]').forEach(el => {
        animateCount(el, parseInt(el.dataset.count));
      });
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ----------------------------------------------------------------
   Skill bars — trigger quando a secao fica visivel
---------------------------------------------------------------- */
function initSkillBars() {
  const section = document.getElementById('skills');
  if (!section) return;
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.skill-bar-fill').forEach(bar => {
        setTimeout(() => { bar.style.width = bar.dataset.target + '%'; }, 300);
      });
      observer.disconnect();
    }
  }, { threshold: 0.2 });
  observer.observe(section);
}

/* ----------------------------------------------------------------
   Contador animado
---------------------------------------------------------------- */
/* ----------------------------------------------------------------
   Contador animado (Versão Corrigida com Suporte a Strings)
---------------------------------------------------------------- */
function animateCount(el, target) {
  let current = 0;
  const step  = target / (1400 / 16);
  
  // 1. Pegamos o texto original bruto do atributo (ex: "6+")
  const textoOriginal = el.getAttribute('data-count');
  
  // 2. Descobrimos se a string original contém o caractere "+"
  const temSinalDeMais = textoOriginal.includes('+');

  const timer = setInterval(() => {
    current += step;
    
    if (current >= target) { 
      current = target; 
      clearInterval(timer); 
      
      // 3. Quando a animação termina, se tinha um "+", nós colocamos ele de volta!
      el.textContent = temSinalDeMais ? Math.floor(current) + '+' : Math.floor(current);
      return;
    }
    
    // Enquanto o número estiver subindo, ele exibe apenas o número inteiro
    el.textContent = Math.floor(current);
  }, 16);
}

//baixar CV:

// 1. Selecionamos o botão de download
const btnBaixarCv = document.getElementById('btn-baixar-cv');

// 2. Ouvimos o evento de clique
btnBaixarCv.addEventListener('click', function(event) {
  // Impede que a página recarregue ou vá para o topo
  event.preventDefault();
  
  // Pegamos o caminho do arquivo que está no HTML
  const caminhoArquivo = this.getAttribute('data-arquivo');
  
  // Criamos um link "fantasma" na memória do computador
  const linkFantasma = document.createElement('a');
  
  // Definimos para onde esse link aponta (o seu PDF)
  linkFantasma.href = caminhoArquivo;
  
  // O TRUQUE: O atributo 'download' força o navegador a baixar em vez de abrir na tela
  // Você pode passar um texto dentro dele para ser o nome do arquivo baixado
  linkFantasma.download = 'Pedro_Marcelino_Curriculo.pdf';
  
  // Simulamos um clique real nesse link invisível
  linkFantasma.click();
});