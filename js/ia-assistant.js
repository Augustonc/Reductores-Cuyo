/**
 * ==================================================================================
 * ASISTENTE DE INGENIERÍA (IA)
 * ==================================================================================
 * Este módulo se encarga de la lógica para generar especificaciones técnicas
 * para reductores industriales utilizando un asistente de IA.
 *
 * Funcionalidades:
 * 1.  Captura los parámetros del formulario.
 * 2.  Intenta obtener una especificación desde una función serverless (API).
 * 3.  Si la API falla, genera una especificación local como fallback.
 * 4.  Muestra el resultado en la interfaz.
 * 5.  Permite enviar la especificación generada por WhatsApp.
 * ==================================================================================
 */

// ===== Helpers para la API y Funciones de Utilidad =====

/**
 * Espera una cantidad de milisegundos.
 * @param {number} n - Milisegundos a esperar.
 * @returns {Promise<void>}
 */
function ms(n) {
  return new Promise(r => setTimeout(r, n));
}

/**
 * Realiza una petición fetch con un tiempo de espera máximo.
 * @param {string} url - La URL a la que hacer la petición.
 * @param {object} options - Opciones de fetch.
 * @param {number} timeoutMs - Tiempo de espera en milisegundos.
 * @returns {Promise<Response>}
 */
async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
  return Promise.race([
    fetch(url, options),
    new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), timeoutMs))
  ]);
}

/**
 * Realiza una petición fetch con reintentos y backoff exponencial en caso de fallo.
 * @param {string} url - La URL a la que hacer la petición.
 * @param {object} options - Opciones de fetch.
 * @param {number} maxRetries - Número máximo de reintentos.
 * @returns {Promise<Response>}
 */
async function fetchWithBackoff(url, options = {}, maxRetries = 2) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const res = await fetchWithTimeout(url, options);
      // Si el status es 429 (Too Many Requests), espera y reintenta
      if (res.status === 429) {
        await ms(Math.pow(2, i) * 1000 + Math.random() * 500);
        continue;
      }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res;
    } catch (e) {
      if (i === maxRetries - 1) throw e;
      await ms(Math.pow(2, i) * 1000 + Math.random() * 500);
    }
  }
}


// ===== Lógica de Cálculo y Generación de Prompts (Fallback) =====

/**
 * Parsea la potencia desde un string (ej: "15 kW", "20hp").
 * @param {string} p - El string de potencia.
 * @returns {number} - La potencia en kW.
 */
function parseKW(p) {
  const s = String(p).trim().toLowerCase();
  const kwMatch = s.match(/([0-9]+(?:\.[0-9]+)?)\s*kw/);
  const hpMatch = s.match(/([0-9]+(?:\.[0-9]+)?)\s*h?p/);
  if (kwMatch) return parseFloat(kwMatch[1]);
  if (hpMatch) return parseFloat(hpMatch[1]) * 0.7457; // 1 HP ≈ 0.7457 kW
  const num = parseFloat(s.replace(/,/g, '.'));
  return isNaN(num) ? 0 : num; // Asume kW si es solo un número
}

/**
 * Estima el torque nominal en Nm basado en la potencia y RPM de salida.
 * @param {number} kw - Potencia en kW.
 * @param {number} rpmOut - RPM de salida.
 * @param {string} servicio - Tipo de servicio ('Continuo' o 'Intermitente').
 * @returns {number} - Torque estimado en Nm.
 */
function estimateTorqueNm(kw, rpmOut, servicio) {
  // T (Nm) ≈ 9550 * P (kW) / n (RPM)
  // Se aplica un factor de servicio: 1.3 para continuo, 1.0 para intermitente.
  const fs = /continuo/i.test(servicio) ? 1.3 : 1.0;
  if (rpmOut <= 0 || kw <= 0) return 0;
  return Math.round((9550 * kw / rpmOut) * fs);
}

/**
 * Construye el prompt para enviar a la IA.
 * @param {object} params - Parámetros del formulario.
 * @returns {string} - El prompt formateado.
 */
function buildUserPrompt({ industria, aplicacion, potencia, rpmIn, rpmOut, servicio }) {
  return `Necesito un borrador de especificación técnica para un reductor industrial basado en:\n- Industria: ${industria}\n- Aplicación: ${aplicacion}\n- Potencia: ${potencia}\n- RPM entrada: ${rpmIn}\n- RPM salida: ${rpmOut}\n- Servicio: ${servicio}\n\nIncluye: Tipo de reductor sugerido, torque nominal estimado (Nm), factor de servicio recomendado, materiales (carcasa/engranajes) y justificación breve. Formato Markdown.`;
}

/**
 * Genera una especificación técnica localmente como fallback si la API falla.
 * @param {object} params - Parámetros del formulario.
 * @returns {string} - Especificación en formato Markdown.
 */
function localGenerateSpecs(params) {
  const { industria, aplicacion, potencia, rpmIn, rpmOut, servicio } = params;
  const kw = parseKW(potencia);
  const ratio = rpmOut > 0 ? (rpmIn / rpmOut) : 0;
  const torque = estimateTorqueNm(kw, rpmOut, servicio);

  // Heurística simple para sugerir un tipo de reductor
  let tipo = 'Helicoidal';
  if (ratio > 60) tipo = 'Planetario';
  else if (ratio > 25) tipo = 'Sinfín-Corona';

  const materiales = `Carcasa: fundición nodular (EN-GJS-400-15) o acero soldado, Engranajes: acero aleado cementado y templado (16MnCr5/8620), dureza 58-62 HRC.`;
  const fsTxt = /continuo/i.test(servicio) ? '1.3 (servicio continuo)' : '1.0 (servicio intermitente)';

  return [
    `## Especificación Preliminar`,
    `**Industria:** ${industria}  \n**Aplicación:** ${aplicacion}`,
    `**Tipo de reductor sugerido:** ${tipo}  \n**Relación estimada:** ${ratio ? ratio.toFixed(1) : '—'}:1`,
    `**Torque nominal estimado:** ${torque} Nm  \n**Factor de servicio recomendado:** ${fsTxt}`,
    `**Materiales:** ${materiales}`,
    `**Notas:** Cálculo preliminar basado en potencia efectiva y RPM de salida. Validar ejes, rodamientos, disipación térmica y montaje.`
  ].join('\n\n');
}


// ===== Interacción con el DOM y Lógica Principal =====

/**
 * Orquesta el proceso de generación de especificaciones.
 */
async function generateTechnicalSpecs() {
  const outputDiv = document.getElementById('ia-specs-output');
  const loadingIndicator = document.getElementById('ia-loading');
  const specsContent = document.getElementById('specs-content');
  const formButton = document.querySelector('#specs-form button[type="submit"]');
  const apiStatus = document.getElementById('api-status');

  // 1. Resetear la UI
  outputDiv.classList.add('hidden');
  specsContent.innerHTML = '';
  apiStatus.textContent = '';
  loadingIndicator.classList.remove('hidden');
  formButton.disabled = true;
  formButton.innerHTML = '<i data-lucide="sparkles" class="w-5 h-5 mr-3 animate-pulse"></i> Generando...';
  if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();

  // 2. Obtener parámetros del formulario
  const params = {
    industria: document.getElementById('ia-industria').value,
    aplicacion: document.getElementById('ia-aplicacion').value,
    potencia: document.getElementById('ia-potencia').value,
    rpmIn: document.getElementById('ia-velocidad-entrada').value,
    rpmOut: document.getElementById('ia-velocidad-salida').value,
    servicio: document.getElementById('ia-servicio').value,
  };

  try {
    // 3. Intentar llamar a la función serverless
    const userQuery = buildUserPrompt(params);
    const res = await fetchWithBackoff('/.netlify/functions/specs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: userQuery })
    });

    let text = '';
    try {
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) throw new Error('invalid content-type');
      const json = await res.json();
      text = json.text || '';
    } catch (parseErr) {
      throw new Error('parse-error');
    }

    const finalText = text && text.trim().length > 0 ? text : localGenerateSpecs(params);
    specsContent.innerHTML = `<div class="p-2">${formatMarkdownToHTML(finalText)}</div>`;
    apiStatus.textContent = 'Origen: función serverless (.netlify/functions/specs)';
    outputDiv.classList.remove('hidden');

  } catch (error) {
    // 4. Si falla, usar el fallback local
    const offline = localGenerateSpecs(params);
    specsContent.innerHTML = `<div class="p-2">${formatMarkdownToHTML(offline)}</div>`;
    apiStatus.textContent = 'Origen: cálculo local (sin conexión a función)';
    outputDiv.classList.remove('hidden');
    console.error('IA Error/Fallback:', error);

  } finally {
    // 5. Restaurar la UI
    loadingIndicator.classList.add('hidden');
    formButton.disabled = false;
    formButton.innerHTML = '<i data-lucide="sparkles" class="w-5 h-5 mr-3"></i> Generar Especificación IA';
    if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
  }
}

// ===== Listeners =====

document.addEventListener('DOMContentLoaded', () => {
  const specsForm = document.getElementById('specs-form');
  if (specsForm) {
    specsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      generateTechnicalSpecs();
    });
  }

  const whatsappSpecsButton = document.getElementById('whatsapp-specs-button');
  if (whatsappSpecsButton) {
    whatsappSpecsButton.addEventListener('click', () => {
      const specsContent = document.getElementById('specs-content').innerText;
      const num = '5492615177222';
      const msg = `*Consulta generada por Asistente IA de Reductores Cuyo:*\n\n${specsContent}\n\n*Necesito cotización o asesoramiento sobre esta especificación.*`;
      const encoded = encodeURIComponent(msg);
      window.open(`https://wa.me/${num}?text=${encoded}`, '_blank');
    });
  }
});
