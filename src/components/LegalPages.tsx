import React from 'react';
import { FileText, Shield, Cookie, Scale } from 'lucide-react';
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
            <div className='flex items-center gap-3 mb-6'>
              <Shield className='w-8 h-8 text-accent' />
              <h1 className='text-3xl font-bold text-gray-900'>
                Política de Privacidad
              </h1>
            </div>

            <div className='prose max-w-none'>
              <p className='text-gray-600 mb-6' suppressHydrationWarning>
                <strong>Última actualización:</strong>{' '}
                {new Date().toLocaleDateString('es-ES')}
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
                <p className='mb-4'>El tratamiento de tus datos se basa en:</p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>
                    <strong>Consentimiento:</strong> Para comunicaciones
                    comerciales
                  </li>
                  <li>
                    <strong>Ejecución contractual:</strong> Para prestación de
                    servicios
                  </li>
                  <li>
                    <strong>Interés legítimo:</strong> Para mejora de servicios
                  </li>
                  <li>
                    <strong>Cumplimiento legal:</strong> Para obligaciones
                    fiscales y contables
                  </li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  5. Conservación de Datos
                </h2>
                <p>Conservaré tus datos durante:</p>
                <ul className='list-disc pl-6 space-y-2 mt-4'>
                  <li>
                    <strong>Datos de contacto:</strong> Hasta que solicites su
                    eliminación
                  </li>
                  <li>
                    <strong>Datos contractuales:</strong> Durante la relación
                    comercial + 6 años
                  </li>
                  <li>
                    <strong>Datos fiscales:</strong> 4 años según normativa
                    fiscal
                  </li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  6. Tus Derechos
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
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  7. Seguridad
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
            <div className='flex items-center gap-3 mb-6'>
              <FileText className='w-8 h-8 text-accent' />
              <h1 className='text-3xl font-bold text-gray-900'>
                Términos y Condiciones
              </h1>
            </div>

            <div className='prose max-w-none'>
              <p className='text-gray-600 mb-6' suppressHydrationWarning>
                <strong>Última actualización:</strong>{' '}
                {new Date().toLocaleDateString('es-ES')}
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
                  <li>Web profesional de lanzamiento, cuando la oferta esté activa</li>
                  <li>Mantenimiento web mensual</li>
                  <li>Bonos de horas de soporte técnico</li>
                  <li>Mantenimiento de aplicaciones, previa valoración</li>
                </ul>
                <p className='mt-4'>
                  El detalle comercial de cada servicio (forma de pago,
                  revisiones, caducidad de bonos, permanencia) se describe en{' '}
                  <a
                    href='/condiciones-del-proyecto'
                    className='font-semibold text-accent underline'
                  >
                    Condiciones del proyecto
                  </a>
                  , en la propuesta o en la página de pago correspondiente.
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
                    propuesta o en la página de pago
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
                  contratan mediante el pago en la página correspondiente
                  (Stripe) o, cuando el servicio requiere valoración previa, tras
                  confirmar por escrito que el plan encaja.
                </p>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  5. Precios y Pagos
                </h2>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>
                    Los precios se especifican en cada propuesta o página de
                    pago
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
                    Oferta de lanzamiento: reserva y resto antes de publicar,
                    según la página de la oferta
                  </li>
                  <li>
                    Mantenimiento mensual: pago periódico. Los planes públicos
                    no tienen permanencia, salvo que se haya acordado otra cosa
                    por escrito
                  </li>
                  <li>
                    Bonos de horas: pago único. Las horas se descuentan según el
                    tiempo real trabajado y caducan en el plazo indicado en la
                    página de pago
                  </li>
                  <li>
                    Formas de pago: Stripe y transferencia bancaria
                  </li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  6. Plazos de Entrega
                </h2>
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
                  <li>
                    El cliente adquiere los derechos de uso del proyecto una vez
                    abonado íntegramente
                  </li>
                  <li>
                    36web se reserva el derecho a mostrar el proyecto en su
                    portfolio
                  </li>
                  <li>
                    El código fuente y las metodologías desarrolladas son
                    propiedad de 36web
                  </li>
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
            <div className='flex items-center gap-3 mb-6'>
              <Cookie className='w-8 h-8 text-accent' />
              <h1 className='text-3xl font-bold text-gray-900'>
                Política de Cookies
              </h1>
            </div>

            <div className='prose max-w-none'>
              <p className='text-gray-600 mb-6' suppressHydrationWarning>
                <strong>Última actualización:</strong>{' '}
                {new Date().toLocaleDateString('es-ES')}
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
                  Tipos de cookies que utilizo
                </h2>

                <div className='space-y-6'>
                  <div className='border-l-4 border-green-500 pl-4'>
                    <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                      Cookies Técnicas (Necesarias)
                    </h3>
                    <p className='text-gray-600 mb-2'>
                      Esenciales para el funcionamiento del sitio web.
                    </p>
                    <ul className='list-disc pl-6 space-y-1 text-sm'>
                      <li>Mantener la sesión del usuario</li>
                      <li>Recordar preferencias de idioma</li>
                      <li>Seguridad y autenticación</li>
                    </ul>
                  </div>

                  <div className='border-l-4 border-accent pl-4'>
                    <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                      Cookies Analíticas
                    </h3>
                    <p className='text-gray-600 mb-2'>
                      Nos ayudan a entender cómo los usuarios interactúan con el
                      sitio.
                    </p>
                    <ul className='list-disc pl-6 space-y-1 text-sm'>
                      <li>Google Analytics (estadísticas de uso)</li>
                      <li>Páginas más visitadas</li>
                      <li>Tiempo de permanencia</li>
                    </ul>
                  </div>

                  <div className='border-l-4 border-purple-500 pl-4'>
                    <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                      Cookies de Funcionalidad
                    </h3>
                    <p className='text-gray-600 mb-2'>
                      Mejoran la experiencia del usuario.
                    </p>
                    <ul className='list-disc pl-6 space-y-1 text-sm'>
                      <li>Recordar formularios completados</li>
                      <li>Preferencias de visualización</li>
                      <li>Configuración personalizada</li>
                    </ul>
                  </div>

                  <div className='border-l-4 border-ink-dark pl-4'>
                    <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                      Cookies de publicidad
                    </h3>
                    <p className='text-gray-600 mb-2'>
                      Solo si las aceptas. Sirven para medir si nuestros anuncios
                      funcionan, no para mostrarte publicidad personalizada.
                    </p>
                    <ul className='list-disc pl-6 space-y-1 text-sm'>
                      <li>Google Ads (medición de campañas)</li>
                    </ul>
                  </div>
                </div>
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
                    Deshabilitar las cookies técnicas puede afectar al
                    funcionamiento correcto del sitio web.
                  </p>
                </div>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  Cookies de terceros
                </h2>
                <p className='mb-4'>
                  Utilizo servicios de terceros que pueden instalar sus propias
                  cookies:
                </p>
                <ul className='list-disc pl-6 space-y-2'>
                  <li>
                    <strong>Google Analytics:</strong> Para análisis de tráfico
                    web, si aceptas las cookies de estadísticas.
                  </li>
                  <li>
                    <strong>Google Ads:</strong> Para medir el resultado de
                    nuestras campañas, si aceptas las cookies de publicidad.
                  </li>
                  <li>
                    <strong>Google Fonts:</strong> Para cargar fuentes
                    tipográficas
                  </li>
                  <li>
                    <strong>Pexels:</strong> Para mostrar imágenes optimizadas
                  </li>
                </ul>
              </section>

              <section className='mb-8'>
                <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                  Consentimiento
                </h2>
                <p className='mb-4'>
                  Puedes aceptar, rechazar o elegir las categorías en el aviso
                  de cookies. Navegar o enviar un formulario no implica aceptar
                  estadísticas ni campañas. Puedes cambiar tu elección desde el
                  botón Cookies; se recuerda durante 180 días.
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
            <div className='flex items-center gap-3 mb-6'>
              <Scale className='w-8 h-8 text-accent' />
              <h1 className='text-3xl font-bold text-gray-900'>Aviso Legal</h1>
            </div>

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
                    href='/politica-de-privacidad'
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
