
async function loadCSVInto(tableId, csvPath) {
  // Small CSV parser that supports quoted fields and newlines inside quotes
  function parseCSV(text) {
    const rows = [];
    let row = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (ch === '"') {
        if (inQuotes && next === '"') { // escaped quote
          cur += '"';
          i++; // skip next
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        row.push(cur);
        cur = '';
      } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
        // handle CRLF as single newline
        if (ch === '\r' && next === '\n') { /* skip, will handle on \n */ }
        if (cur !== '' || row.length > 0) {
          row.push(cur);
          rows.push(row);
          row = [];
          cur = '';
        }
      } else {
        cur += ch;
      }
    }
    // push last
    if (inQuotes) {
      // malformed CSV: unclosed quote - still push what we have
    }
    if (cur !== '' || row.length > 0) {
      row.push(cur);
      rows.push(row);
    }
    // Trim possible empty last row
    return rows.map(r => r.map(c => c.trim()));
  }

  try {
    const resp = await fetch(csvPath);
    const text = await resp.text();
    if (!text) return;
    const parsed = parseCSV(text.replace(/\uFEFF/g, ''));
    if (!parsed.length) return;
    const headers = parsed[0].map(h => h.trim());
    const dataRows = parsed.slice(1);
    const tbody = document.getElementById(tableId);
    if (!tbody) return;
    tbody.innerHTML = '';
    for (let i = 0; i < dataRows.length; i++) {
      const tr = document.createElement('tr');
      const row = dataRows[i];
      for (let j = 0; j < headers.length; j++) {
        const header = (headers[j] || '').toLowerCase();
        const col = row[j] !== undefined ? row[j] : '';
        const td = document.createElement('td');
        if (header === 'evidencia' && col && col.trim() !== '-' ) {
          const path = col.trim();
          const a = document.createElement('a');
          a.href = path;
          a.target = '_blank';
          const img = document.createElement('img');
          img.src = path;
          img.alt = 'evidencia';
          img.className = 'evidence-thumb';
          a.appendChild(img);
          td.appendChild(a);
        } else {
          td.textContent = col;
        }
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
  } catch (e) {
    console.error('No se pudo cargar CSV', e);
  }
}
// Auto-load CSV in specific pages
if (location.pathname.endsWith('ejecucion-plan.html')) {
  loadCSVInto('tabla-ejecucion', 'data/casos-prueba.csv');
}
if (location.pathname.endsWith('yohel.html')) {
  loadCSVInto('tabla-ejecucion', 'data/casos-prueba-yohel.csv');
}
if (location.pathname.endsWith('casos-prueba.html')) {
  loadCSVInto('tabla-casos', 'data/casos-prueba.csv');
}
