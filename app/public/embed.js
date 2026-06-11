(() => {
  const currentScript = document.currentScript;
  const target = document.querySelector(currentScript?.dataset?.target || '#gaokao-travel-assistant');
  const apiBase = currentScript?.dataset?.apiBase || 'http://localhost:5188';
  if (!target) return;

  target.innerHTML = `
    <div style="font-family: system-ui, -apple-system, Segoe UI, sans-serif; border: 1px solid #d8d0c2; border-radius: 8px; padding: 16px; background: #fffaf0; color: #1d2527;">
      <h3 style="margin: 0 0 10px;">高考后去哪玩助手</h3>
      <textarea rows="4" style="width: 100%; box-sizing: border-box; border: 1px solid #d8d0c2; border-radius: 8px; padding: 10px;">我高考后想和同学玩 3 天，预算 2500 元，帮我推荐。</textarea>
      <button style="margin-top: 10px; min-height: 40px; border: 0; border-radius: 8px; background: #d9654f; color: #fff; font-weight: 700; padding: 0 14px;">生成方案</button>
      <div data-result style="margin-top: 12px; line-height: 1.6;"></div>
    </div>
  `;

  const textarea = target.querySelector('textarea');
  const button = target.querySelector('button');
  const result = target.querySelector('[data-result]');

  button.addEventListener('click', async () => {
    result.textContent = '生成中...';
    const res = await fetch(`${apiBase}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: textarea.value, version: 'ultimate' })
    });
    const data = await res.json();
    result.textContent = data.answer || data.error || '没有结果';
  });
})();
