document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile navigation toggle + Escape/link close
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // 2. Highlight active navigation link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });

  // 3. Auto-update copyright year if #year exists
  const yearEl = document.querySelector('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Shared HTML escaping helper
  const esc = str =>
    String(str ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

  // 4. Publications list filtering + Copy BibTeX
  const pubList = document.querySelector('#publication-list');
  if (pubList) {
    const formatDoiUrl = doi => {
      if (!doi) return '';
      return /^https?:\/\//i.test(doi) ? doi : `https://doi.org/${doi.replace(/^doi:\s*/i, '')}`;
    };

    const buildBibtex = p => {
      const firstAuthor = (p.authors || 'Younus').split(';')[0].split(',')[0].trim().split(/\s+/).pop().replace(/[^a-zA-Z]/g, '') || 'Younus';
      const firstWord = (p.title || 'paper').replace(/[^a-zA-Z0-9\s]/g, '').trim().split(/\s+/)[0] || 'paper';
      const key = `${firstAuthor}${p.year || ''}${firstWord}`;
      const cleanDoi = p.doi ? p.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, '') : '';

      return [
        `@article{${key},`,
        `  author  = {${p.authors || 'Awais Younus'}},`,
        `  title   = {${p.title || ''}},`,
        `  journal = {${p.journal || ''}},`,
        `  year    = {${p.year || ''}}${cleanDoi ? ',' : ''}`,
        cleanDoi ? `  doi     = {${cleanDoi}}` : null,
        `}`
      ].filter(Boolean).join('\n');
    };

    fetch('assets/publications.json')
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(data => {
        const search = document.querySelector('#pub-search');
        const yearSelect = document.querySelector('#pub-year');
        const countEl = document.querySelector('#pub-count');

        if (yearSelect) {
          const years = [...new Set(data.map(p => p.year).filter(Boolean))].sort((a, b) => b - a);
          years.forEach(y => {
            const opt = document.createElement('option');
            opt.value = y;
            opt.textContent = y;
            yearSelect.appendChild(opt);
          });
        }

        const render = () => {
          const q = (search?.value || '').trim().toLowerCase();
          const y = yearSelect?.value || '';

          const filtered = data.filter(p => {
            const haystack = `${p.title || ''} ${p.journal || ''} ${p.authors || ''} ${p.year || ''}`.toLowerCase();
            return (!q || haystack.includes(q)) && (!y || String(p.year) === y);
          });

          pubList.innerHTML = filtered.length
            ? filtered.map((p, idx) => {
                const doiUrl = formatDoiUrl(p.doi);
                return `
                  <article class="publication">
                    <div class="year">${esc(p.year)}</div>
                    <h3>${esc(p.title)}</h3>
                    <div class="authors">${esc(p.authors)}</div>
                    <div class="meta"><em>${esc(p.journal)}</em></div>
                    <div class="pub-actions">
                      ${doiUrl ? `<a href="${esc(doiUrl)}" target="_blank" rel="noopener">DOI / publisher record ↗</a>` : ''}
                      <button type="button" class="btn-copy" data-idx="${idx}">Copy BibTeX</button>
                    </div>
                  </article>`;
              }).join('')
            : '<div class="empty">No publications match these filters.</div>';

          pubList.querySelectorAll('.btn-copy').forEach(btn => {
            btn.addEventListener('click', () => {
              const pub = filtered[Number(btn.dataset.idx)];
              if (!pub || !navigator.clipboard) return;
              navigator.clipboard.writeText(buildBibtex(pub)).then(() => {
                const orig = btn.textContent;
                btn.textContent = 'Copied ✓';
                setTimeout(() => { btn.textContent = orig; }, 1800);
              });
            });
          });

          if (countEl) {
            countEl.textContent = `Showing ${filtered.length} of ${data.length} curated records`;
          }
        };

        if (search) search.addEventListener('input', render);
        if (yearSelect) yearSelect.addEventListener('change', render);
        render();
      })
      .catch(() => {
        pubList.innerHTML = '<p>Publication data could not be loaded. Please visit the official BZU profile for the current record.</p>';
      });
  }

  // 5. Postgraduate supervision table search & filtering
  const supBody = document.querySelector('#supervision-body');
  if (supBody) {
    fetch('assets/supervision.json')
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(data => {
        const search = document.querySelector('#sup-search');
        const levelSelect = document.querySelector('#sup-level');
        const yearSelect = document.querySelector('#sup-year');
        const countEl = document.querySelector('#sup-count');

        if (yearSelect) {
          const years = [...new Set(data.map(s => s.year).filter(Boolean))].sort((a, b) => b - a);
          years.forEach(y => {
            const opt = document.createElement('option');
            opt.value = y;
            opt.textContent = y;
            yearSelect.appendChild(opt);
          });
        }

        const render = () => {
          const q = (search?.value || '').trim().toLowerCase();
          const lvl = levelSelect?.value || '';
          const yr = yearSelect?.value || '';

          const filtered = data.filter(s => {
            const haystack = `${s.student || ''} ${s.title || ''} ${s.level || ''} ${s.year || ''}`.toLowerCase();
            return (!q || haystack.includes(q)) &&
                   (!lvl || s.level === lvl) &&
                   (!yr || String(s.year) === yr);
          });

          supBody.innerHTML = filtered.length
            ? filtered.map(s => `
                <tr>
                  <td><span class="pill">${esc(s.level)}</span></td>
                  <td><span class="year">${esc(s.year)}</span></td>
                  <td><strong>${esc(s.student)}</strong></td>
                  <td>${esc(s.title)}</td>
                </tr>`).join('')
            : '<tr><td colspan="4" class="empty">No supervision records match these filters.</td></tr>';

          if (countEl) {
            const phdCount = filtered.filter(s => s.level === 'PhD').length;
            const mphilCount = filtered.filter(s => s.level === 'MPhil').length;
            countEl.textContent = `Showing ${filtered.length} of ${data.length} completed postgraduate theses (${phdCount} PhD, ${mphilCount} MPhil)`;
          }
        };

        if (search) search.addEventListener('input', render);
        if (levelSelect) levelSelect.addEventListener('change', render);
        if (yearSelect) yearSelect.addEventListener('change', render);
        render();
      })
      .catch(() => {
        supBody.innerHTML = '<tr><td colspan="4">Supervision data could not be loaded. Please visit the official BZU profile for the current record.</td></tr>';
      });
  }
});
