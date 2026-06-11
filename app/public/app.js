let currentVersion = 'ultimate';

const $ = (selector) => document.querySelector(selector);

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function renderMarkdown(markdown) {
  const lines = escapeHtml(markdown).split('\n');
  const html = [];
  let inList = false;

  for (const line of lines) {
    if (line.startsWith('## ')) {
      if (inList) html.push('</ul>');
      inList = false;
      html.push(`<h2>${line.slice(3)}</h2>`);
    } else if (line.startsWith('### ')) {
      if (inList) html.push('</ul>');
      inList = false;
      html.push(`<h3>${line.slice(4)}</h3>`);
    } else if (line.startsWith('- ')) {
      if (!inList) html.push('<ul>');
      inList = true;
      html.push(`<li>${line.slice(2)}</li>`);
    } else if (line.trim()) {
      if (inList) html.push('</ul>');
      inList = false;
      html.push(`<p>${line}</p>`);
    }
  }

  if (inList) html.push('</ul>');
  return html.join('');
}

function payload() {
  return {
    version: currentVersion,
    message: $('#message').value,
    origin: $('#origin').value,
    days: $('#days').value,
    budget: $('#budget').value,
    companions: $('#companions').value,
    preferences: $('#preferences').value,
    constraints: $('#constraints').value,
    autoSearch: false
  };
}

async function loadVersions() {
  const res = await fetch('/api/versions');
  const data = await res.json();
  const wrap = $('#versions');
  wrap.innerHTML = '';
  for (const version of data.versions) {
    const button = document.createElement('button');
    button.className = `version-btn${version.id === currentVersion ? ' active' : ''}`;
    button.textContent = version.name;
    button.title = version.bestFor;
    button.addEventListener('click', () => {
      currentVersion = version.id;
      document.querySelectorAll('.version-btn').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
    });
    wrap.appendChild(button);
  }
}

function renderCards(cards = []) {
  $('#cards').innerHTML = cards
    .map((card) => `
      <section class="card">
        <span class="badge">${escapeHtml(card.confidence)} confidence</span>
        <h3>${escapeHtml(card.region)}</h3>
        <p><strong>去处：</strong>${escapeHtml(card.places.slice(0, 6).join('、'))}</p>
        <p><strong>会做：</strong>${escapeHtml(card.activities.slice(0, 6).join('、'))}</p>
        <p><strong>提醒：</strong>${escapeHtml(card.safety[0] || '需实时核验')}</p>
      </section>
    `)
    .join('');
}

function renderSources(sources = []) {
  $('#sources').innerHTML = sources
    .map((source) => {
      const href = source.url.startsWith('local:') ? '#' : source.url;
      return `<li><a href="${escapeHtml(href)}" target="_blank" rel="noreferrer">${escapeHtml(source.title)}</a></li>`;
    })
    .join('');
}

async function generate() {
  $('#status').textContent = 'Working';
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload())
  });
  const data = await res.json();
  $('#resultTitle').textContent = data.version?.name || '生成结果';
  $('#answer').innerHTML = renderMarkdown(data.answer || data.error || '');
  renderCards(data.cards || []);
  renderSources(data.sources || []);
  $('#status').textContent = res.ok ? 'Done' : 'Error';
}

async function searchSources() {
  $('#status').textContent = 'Searching';
  const q = encodeURIComponent($('#message').value);
  const res = await fetch(`/api/search?q=${q}`);
  const data = await res.json();
  const sources = [
    ...(data.curated || []),
    ...(data.liveSearchLinks || [])
  ];
  renderSources(sources);
  $('#status').textContent = 'Sources';
}

$('#generate').addEventListener('click', generate);
$('#search').addEventListener('click', searchSources);

await loadVersions();
