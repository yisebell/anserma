const nodemailer = require('nodemailer');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

exports.handler = async function (event) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ ok: false, error: 'Método no permitido.' })
    };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch (_) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'Solicitud JSON inválida.' })
    };
  }

  // Campo trampa anti-bots (honeypot)
  if (body.website && String(body.website).trim() !== '') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true, message: 'Sugerencia recibida.' })
    };
  }

  // Verificación de captcha matemático en el servidor
  const a = parseInt(body.captchaA, 10);
  const b = parseInt(body.captchaB, 10);
  const ans = parseInt(body.captchaAnswer, 10);
  if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(ans) || a < 1 || a > 20 || b < 1 || b > 20 || a + b !== ans) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'La respuesta de verificación (captcha) es incorrecta.' })
    };
  }

  const nombre = String(body.nombre || 'Visitante anónimo').trim().slice(0, 120);
  const correo = String(body.correo || '').trim().slice(0, 160);
  const categoria = String(body.categoria || 'Sugerencia general').trim().slice(0, 80);
  const mensaje = String(body.mensaje || '').trim().slice(0, 3000);
  const pagina = String(body.pagina || 'Anserma Histórica').trim().slice(0, 200);

  if (mensaje.length < 10) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'Por favor escribe una sugerencia de al menos 10 caracteres.' })
    };
  }

  // Validación del archivo adjunto opcional (JPG, PNG, WEBP o PDF · máx. 3 MB)
  const MAX_BYTES = 3 * 1024 * 1024;
  const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp', 'application/pdf']);
  const attachments = [];
  let adjuntoResumen = 'Ninguno';

  if (body.adjunto && body.adjunto.contentBase64) {
    const contentType = String(body.adjunto.contentType || '').trim().toLowerCase();
    if (!ALLOWED_MIME.has(contentType)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ ok: false, error: 'Tipo de archivo no permitido. Usa JPG, PNG, WEBP o PDF.' })
      };
    }
    const rawBuf = Buffer.from(String(body.adjunto.contentBase64), 'base64');
    if (!rawBuf.length || rawBuf.length > MAX_BYTES) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ ok: false, error: 'El archivo adjunto supera el límite máximo permitido de 3 MB.' })
      };
    }
    const safeName = String(body.adjunto.filename || 'adjunto')
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .slice(0, 100);
    attachments.push({
      filename: safeName,
      content: rawBuf,
      contentType
    });
    const kb = Math.max(1, Math.round(rawBuf.length / 1024));
    adjuntoResumen = `${safeName} (${kb >= 1024 ? (kb / 1024).toFixed(2) + ' MB' : kb + ' KB'})`;
  }

  const smtpUser = (process.env.SMTP_USER || 'yisebell.pruebas@gmail.com').trim();
  const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const smtpTo = (process.env.SMTP_TO || 'yisebell.pruebas@gmail.com').trim();

  if (!smtpPass) {
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({
        ok: false,
        error: 'El servicio de correo aún no tiene configurada la variable de entorno SMTP_PASS en Netlify.'
      })
    };
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });

  const subject = `[Anserma Histórica] ${categoria} — de ${nombre}`;
  const textBody = [
    'Nueva sugerencia recibida desde Anserma Histórica',
    '--------------------------------------------------',
    `Nombre: ${nombre}`,
    `Correo: ${correo || 'No proporcionado'}`,
    `Categoría: ${categoria}`,
    `Página de origen: ${pagina}`,
    `Archivo adjunto: ${adjuntoResumen}`,
    '',
    'Mensaje:',
    mensaje
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; color: #2B1D14; border: 1px solid #D9C8AE; border-radius: 14px; overflow: hidden;">
      <div style="background: #1B6348; color: #FAF5EB; padding: 18px 22px;">
        <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #F4DF95;">Anserma Histórica · Buzón de Sugerencias</div>
        <h2 style="margin: 6px 0 0; font-size: 20px;">${escapeHtml(categoria)}</h2>
      </div>
      <div style="padding: 20px 22px; background: #FDFBF7;">
        <p style="margin: 0 0 8px;"><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>
        <p style="margin: 0 0 8px;"><strong>Correo:</strong> ${escapeHtml(correo || 'No proporcionado')}</p>
        <p style="margin: 0 0 8px;"><strong>Página de origen:</strong> ${escapeHtml(pagina)}</p>
        <p style="margin: 0 0 14px;"><strong>Archivo adjunto:</strong> ${escapeHtml(adjuntoResumen)}</p>
        <div style="padding: 14px 16px; background: #F5EFE2; border-left: 4px solid #C88D22; border-radius: 8px; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(mensaje)}</div>
      </div>
      <div style="padding: 12px 22px; background: #F3EAD9; font-size: 11px; color: #5C4230;">
        Enviado automáticamente desde <strong>anserma-historica.netlify.app</strong> vía SMTP de Google.
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Anserma Histórica" <${smtpUser}>`,
      to: smtpTo,
      replyTo: correo && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) ? correo : undefined,
      subject,
      text: textBody,
      html: htmlBody,
      attachments
    });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        ok: true,
        message: '¡Gracias! Tu sugerencia fue enviada correctamente.'
      })
    };
  } catch (err) {
    console.error('Error SMTP:', err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        ok: false,
        error: 'No se pudo enviar el correo en este momento. Verifica la configuración SMTP_PASS en Netlify.'
      })
    };
  }
};
