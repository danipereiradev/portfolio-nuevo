import React from 'react';
import { PHONE_DISPLAY } from '../config/contact';

export type LegalPageId = 'privacy' | 'terms' | 'cookies' | 'legal';

interface LegalPagesProps {
  page: LegalPageId;
  /** Solo el contenido, sin el contenedor de página (lo usa el rediseño). */
  bare?: boolean;
}

const LegalPages: React.FC<LegalPagesProps> = ({ page, bare = false }) => {
  const getPageContent = () => {
    switch (page) {
      case 'privacy':
        return (
          <div className='space-y-6'>
            <div className='prose max-w-none'>
              <p className='text-gray-600 mb-6'>
                <strong>Última actualización:</strong>{' '}
                1 de enero de 2027
              </p>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  1. Responsable del Tratamiento
                </h2>
                <div className='bg-gray-50 p-4 rounded-lg'>
                  <p>
                    <strong>Responsable:</strong> Daniel Pereira Gesteiro
                  </p>
                  <p>
                    <strong>NIF:</strong> 36153235H
                  </p>
                  <p>
                    <strong>Dirección:</strong> Calle Condega 7, Torrejón de
                    Ardoz, 28850, Madrid, Madrid
                  </p>
                  <p className='text-sm text-gray-600'>
                    Dirección fiscal. No atendemos visitas presenciales.
                  </p>
                  <p>
                    <strong>Email:</strong> hola@36web.es
                  </p>
                  <p>
                    <strong>Teléfono:</strong> {PHONE_DISPLAY}
                  </p>
                </div>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  2. Información que Recopilo
                </h2>
                <p className='mb-4'>
                  Recopilo la siguiente información cuando utilizas nuestros
                  servicios:
                </p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>
                    <strong>Datos de contacto:</strong> Nombre, email, teléfono,
                    empresa
                  </li>
                  <li>
                    <strong>Datos del proyecto:</strong> Tipo de proyecto,
                    presupuesto, plazos, descripción
                  </li>
                  <li><strong>Candidaturas:</strong> Nombre, email, teléfono, ciudad, especialidad, experiencia, disponibilidad, portfolio y currículum, si nos los envías desde Trabaja con nosotros</li>
                  <li>
                    <strong>Datos técnicos:</strong> Dirección IP, navegador,
                    dispositivo utilizado
                  </li>
                  <li>
                    <strong>Cookies:</strong> Para mejorar la experiencia de
                    usuario
                  </li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  3. Finalidad del Tratamiento
                </h2>
                <p className='mb-4'>Utilizo tus datos para:</p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>
                    Responder a tus consultas y solicitudes de presupuesto
                  </li>
                  <li>Proporcionar servicios de desarrollo web</li>
                  <li>
                    Enviar comunicaciones comerciales (con tu consentimiento)
                  </li>
                  <li>Cumplir con obligaciones legales</li>
                  <li>Mejorar nuestros servicios</li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  4. Base Legal
                </h2>
                <p className='mb-4'>
                  El tratamiento de tus datos se basa en:
                </p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li><strong>Medidas previas a un contrato:</strong> Responder a tu consulta o preparar un presupuesto que nos pides</li>
                  <li><strong>Ejecución del contrato:</strong> Prestarte el servicio</li>
                  <li><strong>Consentimiento:</strong> Valorar tu candidatura, medir visitas y campañas, y enviarte comunicaciones comerciales. Puedes retirarlo cuando quieras</li>
                  <li><strong>Obligación legal:</strong> Facturar y llevar la contabilidad</li>
                  <li><strong>Interés legítimo:</strong> Proteger la web frente a abusos</li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  5. Conservación de Datos
                </h2>
                <p className='mb-4'>
                  Conservamos tus datos durante:
                </p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li><strong>Consultas que no acaban en proyecto:</strong> 12 meses desde el último contacto</li>
                  <li><strong>Candidaturas:</strong> 12 meses</li>
                  <li><strong>Clientes:</strong> Mientras dure la relación y, después, 6 años por las obligaciones contables y mercantiles</li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  6. Quién recibe tus datos
                </h2>
                <p className='mb-4'>
                  No vendemos tus datos. Para trabajar usamos proveedores que los tratan por nuestra cuenta:
                </p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li><strong>Formspree:</strong> Recibe los formularios de la web y nos los envía por correo</li>
                  <li><strong>Hostinger y Google (Gmail):</strong> Correo electrónico</li>
                  <li><strong>Netlify:</strong> Alojamiento de la web</li>
                  <li><strong>Google Analytics y Google Ads:</strong> Medición de visitas y campañas, según lo que elijas en el aviso de cookies</li>
                  <li><strong>Trustindex:</strong> Muestra nuestras reseñas de Google y puede recibir datos técnicos de tu conexión, como la IP</li>
                </ul>
                <p className='mt-4'>
                  Si nos escribes por WhatsApp, Meta trata los datos según su propia política.
                </p>
                <p className='mt-4'>
                  Algunos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En ese caso, la transferencia se apoya en una decisión de adecuación o en las cláusulas contractuales tipo de la Comisión Europea. Puedes pedirnos más información en hola@36web.es.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  7. Tus Derechos
                </h2>
                <p className='mb-4'>Tienes derecho a:</p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>
                    <strong>Acceso:</strong> Conocer qué datos tengo sobre ti
                  </li>
                  <li>
                    <strong>Rectificación:</strong> Corregir datos inexactos
                  </li>
                  <li>
                    <strong>Supresión:</strong> Eliminar tus datos
                  </li>
                  <li>
                    <strong>Limitación:</strong> Restringir el tratamiento
                  </li>
                  <li>
                    <strong>Portabilidad:</strong> Recibir tus datos en formato
                    estructurado
                  </li>
                  <li>
                    <strong>Oposición:</strong> Oponerte al tratamiento
                  </li>
                </ul>
                <p className='mt-4'>
                  Para ejercer estos derechos, contacta con nosotros en:
                  hola@36web.es
                </p>
                <p className='mt-4'>
                  Puedes retirar tu consentimiento en cualquier momento. Si crees
                  que no hemos tratado bien tus datos, puedes reclamar ante la{' '}
                  <a
                    href='https://www.aepd.es/'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='font-semibold text-accent underline'
                  >
                    Agencia Española de Protección de Datos
                  </a>
                  .
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  8. Seguridad
                </h2>
                <p>
                  Implemento medidas técnicas y organizativas apropiadas para
                  proteger tus datos personales contra acceso no autorizado,
                  alteración, divulgación o destrucción.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  9. Contacto
                </h2>
                <p>
                  Para cualquier consulta sobre esta política de privacidad,
                  puedes contactarnos en:
                </p>
                <div className='bg-gray-50 p-4 rounded-lg mt-4'>
                  <p>
                    <strong>Email:</strong> hola@36web.es
                  </p>
                  <p>
                    <strong>Teléfono:</strong> {PHONE_DISPLAY}
                  </p>
                  <p>
                    <strong>Dirección:</strong> Calle Condega 7, Torrejón de
                    Ardoz, 28850, Madrid, Madrid
                  </p>
                  <p className='text-sm text-gray-600'>
                    Dirección fiscal. No atendemos visitas presenciales.
                  </p>
                </div>
              </section>
            </div>
          </div>
        );

      case 'terms':
        return (
          <div className='space-y-6'>
            <div className='prose max-w-none'>
              <p className='text-gray-600 mb-6'>
                <strong>Última actualización:</strong>{' '}
                1 de enero de 2027
              </p>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  1. Información General
                </h2>
                <div className='bg-gray-50 p-4 rounded-lg'>
                  <p>
                    <strong>Titular:</strong> Daniel Pereira Gesteiro
                  </p>
                  <p>
                    <strong>NIF:</strong> 36153235H
                  </p>
                  <p>
                    <strong>Dirección:</strong> Calle Condega 7, Torrejón de
                    Ardoz, 28850, Madrid, Madrid
                  </p>
                  <p className='text-sm text-gray-600'>
                    Dirección fiscal. No atendemos visitas presenciales.
                  </p>
                  <p>
                    <strong>Email:</strong> hola@36web.es
                  </p>
                  <p>
                    <strong>Teléfono:</strong> {PHONE_DISPLAY}
                  </p>
                  <p>
                    <strong>Actividad:</strong> Servicios de desarrollo y diseño
                    web
                  </p>
                </div>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  2. Objeto
                </h2>
                <p>
                  Los presentes términos y condiciones regulan el uso de este
                  sitio web y la contratación de servicios de diseño y desarrollo
                  web, tiendas online, mantenimiento, bonos de horas y
                  servicios relacionados.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  3. Servicios
                </h2>
                <p className='mb-4'>36web ofrece los siguientes servicios:</p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>Diseño y desarrollo de páginas web</li>
                  <li>Diseño y desarrollo de tiendas online</li>
                  <li>Mantenimiento web mensual</li>
                  <li>Bonos de horas de soporte técnico</li>
                  <li>Mantenimiento de aplicaciones, previa valoración</li>
                </ul>
                <p className='mt-4'>
                  El detalle comercial de cada servicio (forma de pago,
                  revisiones, caducidad de bonos, permanencia) se describe en{' '}
                  <a
                    href='/condiciones-del-proyecto/'
                    className='font-semibold text-accent underline'
                  >
                    Condiciones del proyecto
                  </a>{' '}
                  y en la propuesta.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  4. Proceso de Contratación
                </h2>
                <p className='mb-4'>
                  La contratación depende del servicio. En proyectos web y
                  tiendas a medida el proceso habitual es:
                </p>
                <ol className='list-decimal pl-6 space-y-2'>
                  <li>
                    <strong>Solicitud:</strong> El cliente pide propuesta a
                    través del formulario, email, teléfono o WhatsApp
                  </li>
                  <li>
                    <strong>Propuesta:</strong> Se envía una propuesta con
                    alcance, precio y plazos, antes de cobrar
                  </li>
                  <li>
                    <strong>Aceptación:</strong> El cliente acepta la propuesta
                    y las condiciones
                  </li>
                  <li>
                    <strong>Pago inicial:</strong> Según lo indicado en la
                    propuesta
                  </li>
                  <li>
                    <strong>Ejecución:</strong> Se realiza el trabajo acordado
                  </li>
                  <li>
                    <strong>Pago restante y entrega:</strong> En proyectos web y
                    tiendas, el resto se abona antes de la publicación, salvo
                    otro acuerdo. Si el plazo estimado de la propuesta se cumple
                    y el cliente no ha enviado textos, fotos u otros materiales
                    necesarios, el resto es igualmente exigible, según el
                    apartado 5
                  </li>
                </ol>
                <p className='mt-4'>
                  Los mantenimientos mensuales y los bonos de horas se
                  contratan por escrito. Cuando el servicio requiere valoración
                  previa, tras confirmar que el plan encaja.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  5. Precios y Pagos
                </h2>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>
                    Los precios se especifican en cada propuesta
                  </li>
                  <li>
                    Los precios se indican sin IVA, salvo que se indique lo
                    contrario. Se aplica el IVA vigente
                  </li>
                  <li>
                    Proyectos web y tiendas: habitualmente 50 % al inicio y 50
                    % antes de publicar, salvo otro acuerdo por escrito
                  </li>
                  <li>
                    Si, llegado el plazo de entrega estimado en la propuesta, el
                    cliente no ha enviado los textos, fotos, accesos u otros
                    materiales necesarios para publicar, el 50 % restante es
                    exigible aunque la web o la tienda aún no esté publicada.
                    36web puede facturar y cobrar esa parte. Cuando el cliente
                    envíe el material, se estima una nueva fecha de entrega
                  </li>
                  <li>
                    Mantenimiento mensual: pago periódico. Los planes públicos
                    no tienen permanencia, salvo que se haya acordado otra cosa
                    por escrito
                  </li>
                  <li>
                    Bonos de horas: pago único. Las horas se descuentan según el
                    tiempo real trabajado y caducan en el plazo indicado en las
                    Condiciones del proyecto
                  </li>
                  <li>
                    Forma de pago: transferencia bancaria
                  </li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  6. Plazos de Entrega
                </h2>
                <p className='mb-4'>
                  Las páginas web se entregan en un máximo de 72 horas, contadas
                  de lunes a viernes, desde que está hecho el pago inicial y
                  tenemos todo lo necesario: textos, fotos y accesos. Las webs con
                  funciones a medida, las tiendas online y las aplicaciones llevan
                  su plazo en la propuesta.
                </p>
                <p>
                  Los plazos se especifican en cada propuesta y cuentan desde el
                  arranque pagado, siempre que el cliente haya entregado los
                  materiales necesarios (textos, fotos, accesos). Los retrasos
                  por causas imputables al cliente no serán responsabilidad del
                  prestador del servicio. Si el plazo estimado se cumple sin
                  esos materiales, el pago restante de proyectos web y tiendas es
                  exigible según el apartado 5, y la entrega se vuelve a
                  estimar cuando llegue el material.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  7. Propiedad Intelectual
                </h2>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>Cuando el proyecto está pagado por completo, es propiedad del cliente al 100 %. 36web le cede en exclusiva todos los derechos de explotación del diseño, los textos y el código hechos para él, sin límite de tiempo ni de territorio</li>
                  <li>El cliente puede usarlo, modificarlo y encargar cambios a otro profesional</li>
                  <li>El software, las tipografías y las imágenes de terceros mantienen su propia licencia</li>
                  <li>36web puede mostrar el proyecto en su portfolio, salvo que el cliente pida lo contrario por escrito</li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  8. Garantías
                </h2>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>
                    En proyectos web y tiendas entregados se garantiza el
                    correcto funcionamiento durante 3 meses post-entrega
                  </li>
                  <li>Corrección gratuita de errores de programación de lo entregado</li>
                  <li>
                    No incluye modificaciones de diseño, rediseños ni
                    funcionalidades adicionales
                  </li>
                  <li>
                    Mantenimiento mensual y bonos de horas: el trabajo se
                    limita a lo contratado en el plan o en el bono
                  </li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  9. Limitación de Responsabilidad
                </h2>
                <p>
                  La responsabilidad de 36web se limita al importe del proyecto
                  contratado. 36web no será responsable de daños indirectos o
                  lucro cesante.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  10. Resolución de Conflictos
                </h2>
                <p>
                  Para la resolución de controversias, las partes se someten a
                  los juzgados y tribunales de Madrid, renunciando a cualquier
                  otro fuero que pudiera corresponderles.
                </p>
              </section>
            </div>
          </div>
        );

      case 'cookies':
        return (
          <div className='space-y-6'>
            <div className='prose max-w-none'>
              <p className='text-gray-600 mb-6'>
                <strong>Última actualización:</strong>{' '}
                1 de enero de 2027
              </p>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  ¿Qué son las cookies?
                </h2>
                <p>
                  Las cookies son pequeños archivos de texto que se almacenan en
                  tu dispositivo cuando visitas un sitio web. Nos ayudan a
                  mejorar tu experiencia de navegación y a entender cómo
                  utilizas nuestro sitio.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  Cookies y almacenamiento que usamos
                </h2>
                <ul className='list-disc pl-6 space-y-2'>
                  <li><strong>Necesarias:</strong> Guardamos en tu navegador tu elección de cookies, el idioma y el tema. No necesitan permiso</li>
                  <li><strong>Estadísticas, solo si las aceptas:</strong> Google Analytics, con cookies como _ga, para saber qué páginas se visitan</li>
                  <li><strong>Campañas, solo si las aceptas:</strong> Google Ads, con cookies como _gcl_au, para saber si un anuncio ha traído un contacto. No sirven para mostrarte publicidad personalizada</li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  Gestión de cookies
                </h2>
                <p className='mb-4'>
                  Puedes gestionar las cookies de las siguientes maneras:
                </p>

                <div className='bg-gray-50 p-4 rounded-lg mb-4'>
                  <h3 className='font-semibold text-gray-900 mb-2'>
                    Configuración del navegador
                  </h3>
                  <ul className='list-disc pl-6 space-y-1 text-sm text-gray-800'>
                    <li>
                      <strong>Chrome:</strong> Configuración → Privacidad y
                      seguridad → Cookies
                    </li>
                    <li>
                      <strong>Firefox:</strong> Opciones → Privacidad y
                      seguridad → Cookies
                    </li>
                    <li>
                      <strong>Safari:</strong> Preferencias → Privacidad →
                      Cookies
                    </li>
                    <li>
                      <strong>Edge:</strong> Configuración → Cookies y permisos
                      del sitio
                    </li>
                  </ul>
                </div>

                <div className='bg-yellow-50 p-4 rounded-lg'>
                  <h3 className='font-semibold text-yellow-900 mb-2'>
                    ⚠️ Importante
                  </h3>
                  <p className='text-sm text-yellow-800'>
                    Si borras los datos del navegador, volveremos a preguntarte por
                    las cookies.
                  </p>
                </div>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  Servicios de terceros
                </h2>
                <p className='mb-4'>
                  La web carga servicios de otras empresas, que pueden recibir datos técnicos de tu conexión, como la IP:
                </p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li><strong>Google Analytics y Google Ads:</strong> Medición, según tu elección</li>
                  <li><strong>Trustindex:</strong> Carga nuestras reseñas de Google</li>
                  <li><strong>Unsplash:</strong> Sirve algunas fotos del blog</li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  Consentimiento
                </h2>
                <p className='mb-4'>
                  Puedes aceptar, rechazar o elegir las categorías en el aviso
                  de cookies. Navegar o enviar un formulario no implica aceptar
                  estadísticas ni campañas. Puedes cambiar tu elección cuando
                  quieras desde «Configurar cookies», al pie de cualquier página.
                  La recordamos durante 180 días.
                </p>
                <p>
                  Con tu permiso, Google Ads recibe el email y teléfono del
                  formulario mediante hash SHA-256 para atribuir contactos a
                  nuestros anuncios. No usamos estos datos para personalización
                  publicitaria. Sin consentimiento, Consent Mode puede enviar
                  señales de medición sin cookies publicitarias ni datos de
                  contacto.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  Contacto
                </h2>
                <p>
                  Si tienes preguntas sobre nuestra política de cookies, puedes
                  contactarnos:
                </p>
                <div className='bg-gray-50 p-4 rounded-lg mt-4'>
                  <p>
                    <strong>Email:</strong> hola@36web.es
                  </p>
                  <p>
                    <strong>Teléfono:</strong> {PHONE_DISPLAY}
                  </p>
                </div>
              </section>
            </div>
          </div>
        );

      case 'legal':
        return (
          <div className='space-y-6'>
            <div className='prose max-w-none'>
              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  1. Datos Identificativos
                </h2>
                <div className='bg-gray-50 p-6 rounded-lg'>
                  <div className='grid md:grid-cols-2 gap-4'>
                    <div>
                      <p>
                        <strong>Titular:</strong> Daniel Pereira Gesteiro
                      </p>
                      <p>
                        <strong>NIF:</strong> 36153235H
                      </p>
                      <p>
                        <strong>Domicilio:</strong> Calle Condega 7, Torrejón de
                        Ardoz, 28850, Madrid, Madrid
                      </p>
                      <p className='text-sm text-gray-600 mt-1'>
                        Dirección fiscal. No atendemos visitas presenciales.
                      </p>
                    </div>
                    <div>
                      <p>
                        <strong>Email:</strong> hola@36web.es
                      </p>
                      <p>
                        <strong>Teléfono:</strong> {PHONE_DISPLAY}
                      </p>
                      <p>
                        <strong>Sitio web:</strong> 36web.es
                      </p>
                      <p>
                        <strong>Actividad:</strong> Desarrollo y diseño web
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  2. Objeto
                </h2>
                <p>
                  El presente aviso legal regula el uso del sitio web 36web.es
                  (en adelante, "el sitio web"), del que es titular Daniel
                  Pereira Gesteiro.
                </p>
                <p className='mt-4'>
                  La navegación por el sitio web atribuye la condición de
                  usuario del mismo e implica la aceptación plena y sin reservas
                  de todas y cada una de las disposiciones incluidas en este
                  aviso legal.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  3. Condiciones de Uso
                </h2>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>El acceso y uso de este sitio web es gratuito</li>
                  <li>
                    El usuario se compromete a hacer un uso adecuado de los
                    contenidos
                  </li>
                  <li>
                    Queda prohibido el uso del sitio web para fines ilícitos o
                    lesivos
                  </li>
                  <li>
                    No se permite la reproducción, distribución o modificación
                    de los contenidos sin autorización
                  </li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  4. Responsabilidad
                </h2>
                <p className='mb-4'>
                  El titular del sitio web no se hace responsable de:
                </p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>La continuidad y disponibilidad de los contenidos</li>
                  <li>La ausencia de errores en dichos contenidos</li>
                  <li>La ausencia de virus o elementos lesivos</li>
                  <li>
                    Los daños producidos por el acceso o uso del sitio web
                  </li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  5. Propiedad Intelectual
                </h2>
                <p>
                  Todos los contenidos del sitio web (textos, imágenes, sonidos,
                  código fuente, marcas o logotipos) son propiedad de Daniel
                  Pereira Gesteiro o de terceros que han autorizado su uso.
                </p>
                <p className='mt-4'>
                  Queda prohibida la reproducción, distribución, comunicación
                  pública y transformación de dichos contenidos sin la
                  autorización expresa del titular.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  6. Enlaces
                </h2>
                <p>
                  El sitio web puede contener enlaces a otros sitios web. El
                  titular no se hace responsable del contenido de dichos sitios
                  ni de las condiciones de uso de los mismos.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  7. Protección de Datos
                </h2>
                <p>
                  El tratamiento de datos personales se rige por lo dispuesto en
                  nuestra{' '}
                  <a
                    href='/politica-de-privacidad/'
                    className='text-accent hover:underline'
                  >
                    Política de Privacidad
                  </a>
                  , en cumplimiento del Reglamento General de Protección de
                  Datos (RGPD) y la Ley Orgánica de Protección de Datos.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  8. Modificaciones
                </h2>
                <p>
                  El titular se reserva el derecho a modificar cualquier tipo de
                  información que pudiera aparecer en el sitio web, sin que
                  exista obligación de preavisar o poner en conocimiento de los
                  usuarios dichas modificaciones.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  9. Legislación Aplicable
                </h2>
                <p>
                  El presente aviso legal se rige por la legislación española.
                  Para la resolución de cualquier controversia, las partes se
                  someterán a los juzgados y tribunales de Madrid.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  10. Contacto
                </h2>
                <p>
                  Para cualquier consulta relacionada con este aviso legal,
                  puedes contactar con nosotros:
                </p>
                <div className='bg-gray-50 p-4 rounded-lg mt-4'>
                  <p>
                    <strong>Email:</strong> hola@36web.es
                  </p>
                  <p>
                    <strong>Teléfono:</strong> {PHONE_DISPLAY}
                  </p>
                  <p>
                    <strong>Dirección:</strong> Calle Condega 7, Torrejón de
                    Ardoz, 28850, Madrid, Madrid
                  </p>
                  <p className='text-sm text-gray-600'>
                    Dirección fiscal. No atendemos visitas presenciales.
                  </p>
                </div>
              </section>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (bare) return getPageContent();

  return (
    <main className='pt-28 pb-20 bg-white min-h-screen'>
      <div className='container mx-auto'>
        <div className='   mx-auto'>{getPageContent()}</div>
      </div>
    </main>
  );
};

export default LegalPages;
