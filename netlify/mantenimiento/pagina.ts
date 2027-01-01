// Página completa del modo mantenimiento. No depende del build de la web.
// El formulario va al mismo Formspree que el de /contacto/.
export const PAGINA_MANTENIMIENTO = /* html */ `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Estamos renovando la web | 36web</title>
<meta name="theme-color" content="#0b0c0a">
<link rel="icon" type="image/png" sizes="32x32" href="/img/favicon/favicon-32x32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/img/favicon/apple-touch-icon.png">
<style>
@font-face{font-family:Inter;font-weight:400;font-display:swap;src:url(/fonts/inter-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:Inter;font-weight:600;font-display:swap;src:url(/fonts/inter-latin-600-normal.woff2) format("woff2")}
@font-face{font-family:Inter;font-weight:900;font-display:swap;src:url(/fonts/inter-latin-900-normal.woff2) format("woff2")}
*{box-sizing:border-box;margin:0}
:root{--lima:#e1f56e;--fondo:#0b0c0a;--suave:rgba(255,255,255,.68);--linea:rgba(255,255,255,.14)}
body{min-height:100vh;display:flex;flex-direction:column;background:var(--fondo);color:#fff;font:400 1rem/1.6 Inter,system-ui,sans-serif}
.ancho{width:100%;max-width:1160px;margin:0 auto;padding:0 20px}
header{padding:28px 0}
.logo{display:flex;align-items:center;gap:12px;font-size:1.5rem;font-weight:900;letter-spacing:-.02em}
.logo svg{width:48px;height:48px;border-radius:8px}
.logo i{color:var(--lima);font-style:normal}
main.ancho{flex:1;display:grid;gap:56px;align-content:center;padding-top:32px;padding-bottom:64px}
h1{font-size:clamp(2.6rem,6vw,4.6rem);font-weight:900;line-height:1;letter-spacing:-.035em;text-transform:uppercase}
h1 span{display:inline-block;background:var(--lima);color:var(--fondo);padding:.1em .16em .06em;margin-top:.12em;border-radius:.06em}
.intro{max-width:30rem;margin-top:28px;font-size:1.125rem;color:var(--suave)}
.redes{list-style:none;padding:0;margin-top:36px;max-width:30rem;border-top:1px solid var(--linea)}
.redes a{display:flex;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:1px solid var(--linea);color:#fff;text-decoration:none}
.redes span{color:var(--suave)}
.redes b{font-weight:600}
a:hover,.redes a:hover b{color:var(--lima)}
.tarjeta{border:1px solid var(--linea);border-radius:20px;padding:28px 24px;background:rgba(255,255,255,.03)}
h2{font-size:1.5rem;font-weight:900;letter-spacing:-.02em;margin-bottom:24px}
.campo{margin-bottom:20px}
.campo label{display:block;font-size:.875rem;font-weight:600;margin-bottom:6px}
.campo input,.campo textarea{width:100%;padding:12px 14px;border:1px solid rgba(255,255,255,.38);border-radius:10px;background:transparent;color:#fff;font:inherit}
.campo textarea{resize:vertical;min-height:112px}
.acepto{display:flex;gap:12px;align-items:flex-start;font-size:.875rem;color:var(--suave)}
.acepto input{width:20px;height:20px;flex:none;accent-color:var(--lima)}
.acepto a,footer a{color:inherit}
button{margin-top:24px;padding:15px 28px;border:0;border-radius:999px;background:var(--lima);color:var(--fondo);font:600 1rem Inter,system-ui,sans-serif;cursor:pointer}
button:hover{background:#fff}
button:disabled{opacity:.6;cursor:default}
:focus-visible{outline:2px solid var(--lima);outline-offset:3px}
.trampa{position:absolute;left:-9999px}
.aviso{margin-top:18px}
.aviso:empty{display:none}
.error{color:#ff8a7a}
footer{padding:24px 0;border-top:1px solid var(--linea);font-size:.875rem;color:var(--suave)}
footer .ancho{display:flex;flex-wrap:wrap;gap:8px 24px}
@media(min-width:900px){main.ancho{grid-template-columns:1.1fr 1fr;align-items:center}.tarjeta{padding:36px}}
</style>
</head>
<body>
<header><div class="ancho logo">
<svg viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" fill="#000"/><path d="M165 150 L367 239 L367 287 L165 377 L165 321 L304 263 L165 205 Z" fill="#e1f56e"/></svg>
<div>36WEB<i>.</i></div>
</div></header>
<main class="ancho">
<section>
<h1>Estamos renovando <span>la web</span></h1>
<p class="intro">Volvemos pronto. Mientras tanto seguimos trabajando: cuéntanos qué necesitas y te respondemos.</p>
<ul class="redes">
<li><a href="https://www.instagram.com/36web.es/" target="_blank" rel="noopener noreferrer"><span>Instagram</span><b>@36web.es</b></a></li>
<li><a href="https://wa.me/34644665352?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20un%20proyecto%20web." target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><b>644 665 352</b></a></li>
<li><a href="mailto:hola@36web.es"><span>Email</span><b>hola@36web.es</b></a></li>
</ul>
</section>
<section class="tarjeta" id="contacto">
<h2 id="titulo-form" tabindex="-1">Escríbenos</h2>
<form action="https://formspree.io/f/movlevkj" method="post" aria-labelledby="titulo-form">
<div class="campo"><label for="nombre">Nombre</label><input id="nombre" name="name" autocomplete="name" required minlength="2"></div>
<div class="campo"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
<div class="campo"><label for="telefono">Teléfono (opcional)</label><input id="telefono" name="phone" type="tel" autocomplete="tel"></div>
<div class="campo"><label for="mensaje">Mensaje</label><textarea id="mensaje" name="message" required minlength="10" maxlength="1000"></textarea></div>
<div class="trampa" aria-hidden="true"><label>No rellenar <input name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
<input type="hidden" name="origen" value="Página de mantenimiento">
<input type="hidden" name="_subject" value="[Página de mantenimiento] Nuevo mensaje">
<label class="acepto"><input type="checkbox" name="consent" value="true" required><span>He leído y acepto la <a href="/politica-de-privacidad/">política de privacidad</a>.</span></label>
<button type="submit">Enviar</button>
<p class="aviso error" role="alert"></p>
</form>
</section>
</main>
<footer><div class="ancho"><span>36web</span><a href="/aviso-legal/">Aviso legal</a><a href="/politica-de-privacidad/">Privacidad</a><a href="/politica-de-cookies/">Cookies</a></div></footer>
<script>
(function () {
  var form = document.querySelector('form');
  var boton = form.querySelector('button');
  var aviso = form.querySelector('.aviso');
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (boton.disabled) return;
    var datos = Object.fromEntries(new FormData(form));
    datos._replyto = datos.email;
    datos._subject = '[Página de mantenimiento] ' + datos.name;
    datos._cc = 'info.danipereira@gmail.com';
    boton.disabled = true;
    boton.textContent = 'Enviando…';
    aviso.textContent = '';
    fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    }).then(function (res) {
      return res.json().then(function (out) {
        if (!res.ok || out.ok !== true) throw new Error('Error ' + res.status);
      });
    }).then(function () {
      var titulo = document.getElementById('titulo-form');
      var texto = document.createElement('p');
      titulo.textContent = 'Mensaje enviado';
      texto.textContent = 'Gracias por escribirnos. Te respondemos lo antes posible.';
      form.replaceWith(texto);
      titulo.focus();
    }).catch(function () {
      aviso.textContent = 'No se ha podido enviar. Prueba otra vez o escríbenos por WhatsApp.';
      boton.disabled = false;
      boton.textContent = 'Enviar';
    });
  });
})();
</script>
</body>
</html>
`;
