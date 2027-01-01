import {
  CONTACT_PATH,
  SITE_MAINTENANCE_PATH,
  SITE_SHOP_PATH,
  SITE_WEB_PATH,
  withSlash,
} from '../config/contact';
import { BlogFigure } from '../components/BlogArticle';
import type { BlogPost } from './types';

const cuantoCuesta: BlogPost = {
  slug: 'cuanto-cuesta-una-pagina-web-profesional',
  title: 'Cuánto cuesta una página web profesional en 2026',
  description:
    'En 36web una página web profesional cuesta desde 390 € + IVA y las webs con funciones a medida, desde 2.190 €. Qué entra en el precio, qué no y cómo presupuestamos.',
  date: '2026-08-21',
  author: 'Equipo 36web',
  readingMinutes: 6,
  image: '/img/portfolio/new/carper.webp',
  imageAlt: 'Mock de página web profesional',
  category: 'Diseño web',
  content: (
    <>
      <p>
        En 36web, una página web profesional cuesta{' '}
        <strong>desde 390 € + IVA</strong>, y una con funciones a medida, desde
        2.190 € + IVA. El número concreto depende de
        cuántas páginas hace falta, si hay que migrar una web antigua, los
        idiomas y lo que tenga que hacer el sitio: que te escriban, que reserven
        o que informen.
      </p>
      <BlogFigure
        src='/img/portfolio/new/carper.webp'
        alt='Mock de página web profesional de Carper Sonido'
        caption='Una web de empresa no es una plantilla: estructura, fichas y un contacto que se usa.'
      />
      <p>
        No hay un pack cerrado que valga para todos. Quien te da un precio único
        sin preguntar o te está vendiendo una plantilla, o te lo inventa. Aquí
        te dejamos orientación de verdad, y cómo lo presupuestamos en 36web.
      </p>

      <h2>Qué marca el precio de una página web en 2026</h2>
      <p>
        El diseño web a medida no se cobra por “bonito”. Se cobra por alcance.
        Estas son las variables que más mueven el presupuesto:
      </p>
      <ul>
        <li>
          <strong>Páginas y estructura.</strong> Una home, servicios y contacto
          no es lo mismo que una web de empresa con casos, equipo, blog y varias
          líneas de negocio.
        </li>
        <li>
          <strong>Contenidos.</strong> Si tienes textos y fotos, el proyecto
          avanza. Redactar todo desde cero o producir foto se valora aparte.
        </li>
        <li>
          <strong>Idiomas.</strong> Un segundo idioma no es “copiar y pegar”:
          hay que montar la estructura, las URLs y revisar.
        </li>
        <li>
          <strong>Web nueva o rediseño.</strong> Partir de una web antigua
          (dominio, marcas, redirecciones) suma trabajo. No es un parche sobre
          lo que ya tienes.
        </li>
        <li>
          <strong>Funciones.</strong> Formulario y WhatsApp entra en un proyecto
          típico. Reservas, área privada o integraciones raras, no.
        </li>
      </ul>

      <h2>Orientación de precios (2026)</h2>
      <p>
        Precios de una web a medida, no de una plantilla de 79 €. El IVA va
        aparte. El precio cerrado va en la propuesta, por escrito.
      </p>
      <div className='overflow-hidden rounded-lg border-2 border-ink-dark'>
        <table>
          <thead>
            <tr>
              <th>Tipo de web</th>
              <th>Orientación</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Una página (1 día de trabajo)</td>
              <td>390 € + IVA</td>
            </tr>
            <tr>
              <td>Hasta 5 páginas, con tus textos y fotos (2 días)</td>
              <td>690 € + IVA</td>
            </tr>
            <tr>
              <td>Hasta 5 páginas, con textos y SEO local (3 días)</td>
              <td>950 € + IVA</td>
            </tr>
            <tr>
              <td>De 6 a 10 páginas (4 días)</td>
              <td>1.390 € + IVA</td>
            </tr>
            <tr>
              <td>Web con funciones a medida (desde 7 días)</td>
              <td>Desde 2.190 € + IVA</td>
            </tr>
            <tr>
              <td>Tienda online / ecommerce</td>
              <td>Desde 1.690 € + IVA</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Programamos con ayuda de IA y ese ahorro de horas ya está en el precio.
        Si tu caso se sale de estas opciones, te lo decimos antes de empezar, no a mitad
        de obra.
      </p>

      <h2>Qué incluye el precio de un diseño web</h2>
      <p>
        En un proyecto típico de <a href={withSlash(SITE_WEB_PATH)}>diseño web a medida</a>{' '}
        entra esto:
      </p>
      <BlogFigure
        src='/img/portfolio/new/hoyviajamos.webp'
        alt='Mock de página web de Hoy Viajamos'
        caption='Diseño, móvil y publicación con tu dominio. Eso es lo que entra en el precio.'
      />
      <ul>
        <li>Estructura y diseño de la página web, con tu marca.</li>
        <li>Versión móvil (responsive).</li>
        <li>Formulario y WhatsApp, para que te puedan escribir.</li>
        <li>
          Base de SEO on-page: títulos, encabezados, URLs limpias y que cargue.
        </li>
        <li>Publicación con tu dominio. El dominio es tuyo.</li>
        <li>Hosting para arrancar, confirmado en la propuesta.</li>
        <li>Panel sencillo para textos y fotos del día a día.</li>
      </ul>
      <p>
        Cuando está online, la web queda a tu nombre. Archivos y accesos, tuyos.
      </p>

      <h2>Qué no entra (y conviene saberlo)</h2>
      <ul>
        <li>
          El SEO mes a mes. Dejamos una base razonable. Posicionar de continuo
          es otro trabajo.
        </li>
        <li>Redactar todos los textos desde cero, si no hay nada.</li>
        <li>Fotografía o vídeo de producción.</li>
        <li>
          Una <a href={withSlash(SITE_SHOP_PATH)}>tienda online</a>: catálogo, pagos y
          envíos es un ecommerce, no una web corporativa.
        </li>
        <li>
          Mantenimiento mensual. Es opcional, para cuando no quieres tocar la
          web tú.
        </li>
      </ul>

      <h2>Página web barata, plantilla o a medida</h2>
      <p>
        Una plantilla de marketplace sale barata porque es la misma para todos.
        Sirve si te da igual parecerte al de al lado. Un diseño web a medida se
        adapta a tu marca, tus textos y cómo te tienen que encontrar.
      </p>
      <BlogFigure
        src='/img/portfolio/new/elefantes.webp'
        alt='Mock de diseño web a medida'
        caption='A medida no es más caro por sistema. Es la base que pide el caso.'
      />
      <p>
        WordPress encaja cuando quieres editar contenido con facilidad. El
        desarrollo a medida entra cuando la página tiene que hacer algo que una
        plantilla no resuelve bien. En la propuesta te decimos qué base usamos y
        por qué. Sin venderte lo más caro por sistema.
      </p>

      <h2>Cómo se paga y cuánto tarda</h2>
      <p>
        Pedir presupuesto de diseño web es gratis. Nos cuentas el caso. Te
        devolvemos propuesta en el mismo día: qué entra, cuánto sale y cuándo
        está. Si encaja, el 50% al aceptar y arrancamos. El resto, al publicar.
        Si no encaja, lo dices y no pasa nada.
      </p>
      <p>
        El plazo va por escrito. Si nos das todo lo necesario (textos, fotos y
        accesos), entregamos la web en un máximo de 72 horas entre semana. Cuenta
        desde el arranque pagado, no desde el primer mensaje. Con funciones a
        medida, el plazo depende del proyecto.
      </p>

      <h2>¿Cuánto cuesta una página web en Madrid en 2026?</h2>
      <p>
        36web es una agencia de diseño web y marketing digital en Madrid. El
        precio no cambia por código postal: trabajamos en remoto con autónomos y
        empresas de toda España. Si estás en Madrid, también podemos vernos. Lo
        que cambia el precio es el alcance del proyecto, no la ciudad.
      </p>
    </>
  ),
};

const erroresContratarWeb: BlogPost = {
  slug: 'errores-al-contratar-una-pagina-web',
  title: '10 errores al contratar una página web (y cómo evitarlos)',
  description:
    'Dominio a nombre de otro, presupuestos sin detalle, webs que no se ven en el móvil… Los 10 errores más comunes al contratar una página web y cómo evitar cada uno.',
  date: '2026-11-04',
  author: 'Equipo 36web',
  readingMinutes: 8,
  image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80',
  imageAlt: 'Portátil con código de una página web sobre un escritorio',
  category: 'Diseño web',
  faq: [
    {
      q: '¿Qué tengo que pedir antes de contratar una página web?',
      a: 'Un presupuesto por escrito con las páginas y funciones incluidas, el plazo, el número de revisiones, quién es el titular del dominio y los accesos, y qué pasa con el mantenimiento después de publicar.',
    },
    {
      q: '¿El dominio de mi web tiene que estar a mi nombre?',
      a: 'Sí. El dominio debe estar registrado a tu nombre o al de tu empresa, aunque lo gestione la agencia. Si está a nombre del proveedor, depender de él para cambiar de web o de hosting puede salir caro.',
    },
    {
      q: '¿Una web nueva ya viene posicionada en Google?',
      a: 'No. Una web bien hecha trae una base técnica de SEO, pero aparecer arriba en Google requiere trabajo continuo: contenidos, SEO local, ficha de Google y autoridad.',
    },
    {
      q: '¿Cuánto tarda en hacerse una página web profesional?',
      a: 'En 36web, si nos das todo lo necesario (textos, fotos y accesos), la entregamos en un máximo de 72 horas entre semana. Lo que más retrasa un proyecto es no tener el contenido preparado.',
    },
  ],
  content: (
    <>
      <p>
        Contratar una página web parece sencillo hasta que algo falla: la web no
        trae clientes, no puedes cambiar un texto sin pagar o descubres que el
        dominio no está a tu nombre. Casi siempre el problema no es técnico,
        sino una decisión tomada al principio, antes de firmar.
      </p>
      <p>
        <strong>En resumen:</strong> los errores más comunes al contratar una
        página web son elegir solo por precio, no tener el dominio y los
        accesos a tu nombre, aceptar un presupuesto sin detalle, olvidar el
        móvil, dar por hecho el SEO y no preguntar por el mantenimiento. Te los
        explicamos uno a uno, con lo que tienes que pedir para evitarlos.
      </p>

      <h2>1. Elegir la web solo por el precio</h2>
      <p>
        Una web de 200 € y otra de 1.500 € no son el mismo producto con
        distinto precio. La barata suele ser una plantilla genérica, igual que
        la de tu competencia, sin estrategia y sin nadie detrás cuando algo se
        rompe. Lo barato acaba saliendo caro cuando hay que rehacerla al año.
      </p>
      <p>
        <strong>Cómo evitarlo:</strong> compara qué incluye cada propuesta, no
        solo la cifra final. Si quieres una referencia de precios reales, lee{' '}
        <a href='/blog/cuanto-cuesta-una-pagina-web-profesional/'>
          cuánto cuesta una página web profesional
        </a>
        .
      </p>

      <h2>2. No tener el dominio ni los accesos a tu nombre</h2>
      <p>
        Es el error más caro y el más frecuente. Si el dominio, el hosting o el
        panel de la web están a nombre del proveedor, cambiar de agencia se
        convierte en una negociación. En el peor caso, pierdes la dirección que
        tus clientes ya conocen.
      </p>
      <p>
        <strong>Cómo evitarlo:</strong> exige por escrito que el dominio esté a
        tu nombre y que recibirás todos los accesos: dominio, hosting, gestor de
        contenidos, Google Analytics y ficha de Google.
      </p>

      <BlogFigure
        src='https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=1600&q=80'
        alt='Dos personas revisando y firmando un contrato en una mesa'
        caption='Lo que no está por escrito, no existe. Foto: Gabrielle Henderson / Unsplash.'
      />

      <h2>3. Aceptar un presupuesto sin detalle</h2>
      <p>
        «Web corporativa: 900 €» no es un presupuesto, es un precio. Sin saber
        cuántas páginas, qué funciones, cuántas rondas de cambios y qué plazo,
        cualquier petición a mitad de proyecto puede convertirse en un extra.
      </p>
      <p>
        <strong>Cómo evitarlo:</strong> pide una propuesta con secciones,
        funcionalidades (formulario, WhatsApp, reservas, idiomas…), número de
        revisiones, calendario y forma de pago. Si algo no aparece, pregunta.
      </p>

      <h2>4. Olvidarse del móvil y de la velocidad</h2>
      <p>
        La mayoría de visitas a una web de negocio llegan desde el móvil. Si en
        el teléfono los textos se cortan, los botones no se pueden pulsar o la
        página tarda en cargar, ese cliente se va a la siguiente opción de
        Google.
      </p>
      <p>
        <strong>Cómo evitarlo:</strong> pide ver el diseño en móvil antes que en
        ordenador y prueba la web en tu propio teléfono antes de publicarla.
        Una web que carga en menos de tres segundos marca la diferencia.
      </p>

      <BlogFigure
        src='https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1600&q=80'
        alt='Smartphone con una aplicación abierta junto al teclado de un portátil'
        caption='Tu cliente te va a conocer desde el móvil. Foto: Rahul Chakraborty / Unsplash.'
      />

      <h2>5. Pensar que el SEO viene de serie</h2>
      <p>
        Publicar una web no significa aparecer en Google. Una web bien
        construida trae una base técnica (títulos, estructura, velocidad), pero
        posicionarse para «tu servicio + tu ciudad» requiere trabajo continuo.
      </p>
      <p>
        <strong>Cómo evitarlo:</strong> pregunta qué SEO incluye la web y qué
        queda fuera. Si dependes de clientes de tu zona, el{' '}
        <a href='/servicios/seo/'>SEO local</a> y la ficha de Google suelen ser
        lo primero que hay que trabajar.
      </p>

      <h2>6. No preparar los textos y las fotos</h2>
      <p>
        El cuello de botella de casi todos los proyectos no es el diseño, es el
        contenido. Webs que podrían estar en unos días se alargan meses
        esperando los textos de «Quiénes somos» o unas fotos decentes.
      </p>
      <p>
        <strong>Cómo evitarlo:</strong> antes de empezar, reúne tus servicios,
        precios orientativos, preguntas frecuentes de clientes y fotos reales
        de tu negocio. Si no tienes tiempo, pregunta si la agencia puede
        redactar los textos.
      </p>

      <h2>7. Una web sin objetivo claro</h2>
      <p>
        Una web no está para «estar en internet». Está para que te llamen, te
        escriban, reserven o compren. Si no está claro qué tiene que hacer el
        visitante, el diseño acaba siendo bonito pero inútil.
      </p>
      <p>
        <strong>Cómo evitarlo:</strong> define una acción principal (llamar,
        pedir presupuesto, reservar) y asegúrate de que el botón está visible
        en todas las páginas, también en el móvil.
      </p>

      <BlogFigure
        src='https://images.unsplash.com/photo-1505873802958-fd51cd5204fb?auto=format&fit=crop&w=1600&q=80'
        alt='Hombre rascándose la cabeza frente a un portátil'
        caption='Si el visitante tiene que pensar qué hacer, ya lo has perdido. Foto: Shane Rounce / Unsplash.'
      />

      <h2>8. No preguntar por el mantenimiento</h2>
      <p>
        Una web necesita actualizaciones, copias de seguridad y alguien que
        responda cuando algo falla. Muchas webs se quedan abandonadas el día
        después de publicarse, hasta que un plugin desactualizado las rompe o
        las hackea.
      </p>
      <p>
        <strong>Cómo evitarlo:</strong> pregunta quién se encarga de la web
        después del lanzamiento, cuánto cuesta y qué incluye. Si prefieres
        olvidarte, un servicio de{' '}
        <a href={withSlash(SITE_MAINTENANCE_PATH)}>mantenimiento web</a> lo resuelve.
      </p>

      <h2>9. Olvidar lo legal: cookies y privacidad</h2>
      <p>
        Formularios, analítica y anuncios implican tratar datos personales. Una
        web sin política de privacidad, aviso legal o un banner de cookies
        correcto puede acarrear sanciones y, además, transmite poca confianza.
      </p>
      <p>
        <strong>Cómo evitarlo:</strong> confirma que la web incluye los textos
        legales, el consentimiento en los formularios y un aviso de cookies que
        permita aceptar o rechazar.
      </p>

      <h2>10. No pedir ejemplos ni referencias reales</h2>
      <p>
        Cualquiera puede enseñar plantillas bonitas. Lo que cuenta es lo que ha
        conseguido para negocios como el tuyo: webs publicadas que puedes
        visitar, reseñas verificables y resultados concretos.
      </p>
      <p>
        <strong>Cómo evitarlo:</strong> pide webs reales en las que puedas
        entrar y lee sus reseñas en Google. Puedes ver cómo lo hacemos nosotros
        en nuestros <a href='/casos-de-exito/'>casos de éxito</a>.
      </p>

      <BlogFigure
        src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80'
        alt='Gráficas de analítica web en la pantalla de un portátil'
        caption='Una buena web se mide en llamadas, mensajes y ventas. Foto: Luke Chesser / Unsplash.'
      />

      <h2>Checklist antes de firmar</h2>
      <ul>
        <li>Presupuesto por escrito con páginas, funciones, revisiones y plazos.</li>
        <li>Dominio y accesos a tu nombre.</li>
        <li>Diseño pensado primero para el móvil.</li>
        <li>Qué SEO incluye y qué no.</li>
        <li>Quién prepara los textos y las fotos.</li>
        <li>Una acción principal clara: llamar, escribir, reservar o comprar.</li>
        <li>Mantenimiento, copias de seguridad y soporte después de publicar.</li>
        <li>Textos legales y aviso de cookies.</li>
        <li>Webs reales y reseñas que puedas comprobar.</li>
      </ul>
      <p>
        Si estás pensando en una web nueva o en rehacer la tuya, en{' '}
        <a href={withSlash(SITE_WEB_PATH)}>diseño web</a> te contamos cómo trabajamos, y
        si vendes online, mira <a href={withSlash(SITE_SHOP_PATH)}>tiendas online</a>.
        Y si quieres que revisemos tu web antes de decidir nada,{' '}
        <a href={withSlash(CONTACT_PATH)}>escríbenos</a>: es gratis.
      </p>
    </>
  ),
};

const mereceLaPena: BlogPost = {
  slug: 'merece-la-pena-pagar-por-una-web',
  title: '¿Merece la pena pagar por una web en 2027?',
  description:
    'Cuánto se tarda de verdad en hacer una web y por qué la IA no lo cambia todo.',
  date: '2027-01-01',
  author: 'Equipo 36web',
  readingMinutes: 6,
  image: '/img/blog/misma-web-plantilla.webp',
  imageAlt:
    'Ilustración: siete webs de negocios distintos con el mismo diseño y una, la de una panadería, diferente a todas',
  category: 'Diseño web',
  faq: [
    {
      q: '¿Cuánto cuesta una página web profesional en 2027?',
      a: 'En 36web, una web de una sola página cuesta 390 €. Una de hasta cinco páginas, 690 € si nos das los textos y las fotos, o 950 € si también escribimos los textos y preparamos el SEO de tu zona. Son precios sin IVA.',
    },
    {
      q: '¿Cuánto se tarda en hacer una página web?',
      a: 'Una web de una página nos lleva un día de trabajo y una de cuatro o cinco, dos o tres. Si nos das todo lo necesario (textos, fotos y accesos), la entregamos en un máximo de 72 horas entre semana.',
    },
    {
      q: '¿Puedo hacer mi web gratis con IA?',
      a: 'Puedes publicar algo, sí. Lo que no te da es a alguien que entienda tu negocio, decida qué contar, compruebe que todo funciona y siga ahí después. Sin eso es fácil acabar con una web igual que las demás y abandonada.',
    },
    {
      q: '¿Usáis inteligencia artificial para hacer las webs?',
      a: 'Sí. Nos ayuda a programar más rápido, a preparar borradores y con las tareas repetitivas. Qué se cuenta, cómo se diseña y el visto bueno de cada página es cosa nuestra. El tiempo que ahorramos ya está descontado del precio.',
    },
  ],
  content: (
    <>
      <p>
        Sí, merece la pena si pagas para que alguien piense tu web. Si pagas solo
        por tener algo publicado, ya no: eso te lo hace una IA esta misma tarde.
      </p>
      <p>
        Nosotros vivimos de hacer webs, así que haces bien en desconfiar de la
        respuesta. Por eso te contamos cuánto tardamos, qué parte hace la IA,
        qué parte hacemos nosotros y por qué hemos bajado los precios.
      </p>

      <h2>Cuánto se tarda en hacer una web en 2027</h2>
      <p>
        Una web de una sola página nos lleva <strong>un día de trabajo</strong>.
        Una de cuatro o cinco páginas, <strong>dos o tres</strong>: dos si nos
        das los textos y las fotos, tres si también escribimos los textos y
        preparamos el SEO de tu zona.
      </p>
      <p>
        Si nos das todo lo necesario (textos, fotos y accesos), entregamos la web
        en <strong>un máximo de 72 horas entre semana</strong>. Lo que suele alargar
        el calendario está antes, y eso no lo acelera ninguna IA: encontrar
        fotos decentes del local, decidir si quieres enseñar los precios o que
        tu socio saque un rato para mirarla.
      </p>

      <h2>Qué hace la IA en nuestras webs y qué no</h2>
      <p>
        La usamos todos los días y no lo escondemos. Programamos con Claude
        Code, le pedimos borradores y le dejamos las tareas repetitivas que
        antes se comían horas. En{' '}
        <a href='/quienes-somos/'>quiénes somos</a> tienes el reparto completo.
      </p>
      <p>
        Lo que no hace es conocerte. La IA no ha pisado tu taller. No sabe que
        cada semana te llaman para preguntar si abres los sábados, ni que el
        servicio que más te piden es el que menos dinero te deja. Si nadie se lo
        cuenta, rellena el hueco con lo más probable: «soluciones a medida»,
        «pasión por lo que hacemos», «tu satisfacción es nuestra prioridad».
        Frases que le valen igual a una clínica que a una gestoría.
      </p>
      <p>
        Sacar a la luz lo que te hace distinto lleva una conversación. Hay que
        preguntar, escuchar y decidir qué va primero y qué se queda fuera.
      </p>
      <p>
        Además, hoy se crea de todo y se abandona enseguida. En 36web creemos en
        un uso responsable de la IA: la usamos para hacer mejor una web que vas
        a cuidar, no para llenar internet de páginas de usar y tirar.
      </p>

      <h2>No tener la misma web que la mitad de España</h2>
      <p>
        Suena duro, pero haz la prueba. Busca tu oficio y tu ciudad en Google y
        abre cinco resultados. Es fácil que veas la misma portada varias veces:
        foto grande, una frase que podría ser de cualquiera, tres iconos en fila
        y un botón de «Saber más». Tapa los logos e intenta adivinar de quién es
        cada una.
      </p>
      <p>
        Con los carteles pasa igual. El del menú del día, el de la noche de
        tapas, el de las fiestas del barrio: la misma pizarra de mentira, el
        mismo marco, el mismo plato de archivo. Puede que ese bar tenga la mejor
        tortilla de la ciudad, pero por el cartel no te enteras.
      </p>
      <BlogFigure
        src='/img/blog/carteles-misma-plantilla.webp'
        alt='Ilustración de tres carteles, de un menú del día, una noche de tapas y unas fiestas de barrio, hechos con la misma plantilla'
        caption='Tres planes distintos y un solo cartel. Ilustración: 36web.'
      />
      <p>
        Y quien lo cuelga no ha hecho nada mal. Tiene una cocina que sacar
        adelante y necesitaba un cartel para el viernes. El fallo está en la
        plantilla, que se diseñó para servirle a todo el mundo y por eso no
        cuenta nada de nadie.
      </p>
      <p>
        El cartel se quita el lunes. La web se queda años, y la gente la abre
        justo cuando te está comparando con otros tres.
      </p>

      <h2>Qué pagas cuando pagas a un diseñador y a un desarrollador</h2>
      <h3>Que entiendan lo que vendes</h3>
      <p>
        Antes de diseñar preguntamos quién te compra, qué dudas tiene y por qué
        te elige a ti. De ahí sale el orden de la página. Con{' '}
        <a href='/casos-de-exito/camisetas-ahora/'>Camisetas Ahora</a>, un taller
        de serigrafía de Logroño, la respuesta fue un personalizador con el
        que cada cliente diseña su prenda en la propia tienda. Así el pedido les
        llega ya diseñado y ellos solo tienen que fabricarlo y enviarlo. Ninguna
        plantilla habría hecho esa pregunta.
      </p>
      <h3>Que la web se parezca a ti</h3>
      <p>
        Letra, color, fotos y manera de hablar. Un despacho de abogados y una
        escuela de surf no reciben igual a quien entra por la puerta, y en su
        web tampoco deberían. De eso se encarga Cristina, que lleva más de diez
        años en diseño y branding.
      </p>
      <h3>Que funcione cuando nadie mira</h3>
      <p>
        Que cargue rápido, que se lea en un móvil a pleno sol, que Google la
        entienda y que los mensajes del formulario te lleguen. La IA escribe
        código que parece correcto y a veces no lo es. Alguien tiene que saber
        verlo antes que tus clientes.
      </p>
      <h3>Que haya alguien al otro lado</h3>
      <p>
        Si algo falla, nos llamas y te lo coge una persona que conoce tu web.
        Tienes tres meses de garantía y, si luego quieres olvidarte del tema,
        también hacemos{' '}
        <a href={withSlash(SITE_MAINTENANCE_PATH)}>mantenimiento web</a>.
      </p>

      <h2>Entonces, ¿tenía que bajar el precio?</h2>
      <p>
        Creemos que sí. Si una herramienta nos quita horas y te seguimos
        cobrando lo mismo, ese ahorro nos lo estamos quedando sin decírtelo. Así
        que lo hemos descontado. Esto es lo que cuesta hoy una web con nosotros:
      </p>
      <div className='overflow-hidden rounded-lg border-2 border-ink-dark'>
        <table>
          <thead>
            <tr>
              <th>Tu web</th>
              <th>Trabajo</th>
              <th>Precio sin IVA</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Una página</td>
              <td>1 día</td>
              <td>390 €</td>
            </tr>
            <tr>
              <td>Hasta 5 páginas, con tus textos y fotos</td>
              <td>2 días</td>
              <td>690 €</td>
            </tr>
            <tr>
              <td>Hasta 5 páginas, con textos y SEO para tu zona</td>
              <td>3 días</td>
              <td>950 €</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        El ahorro sale de programar más rápido. El rato de entender tu negocio
        sigue siendo el mismo, porque ahí no queremos recortar. Si necesitas más
        páginas o reservas, en <a href={withSlash(SITE_WEB_PATH)}>diseño web</a> están
        todos los precios. También hemos explicado{' '}
        <a href='/blog/cuanto-cuesta-una-pagina-web-profesional/'>
          qué entra y qué no en el precio de una web
        </a>
        .
      </p>

      <h2>Nuestra respuesta</h2>
      <p>
        Pagar por una web en 2027 merece la pena si al acabar tienes una que no
        le valdría a tu competencia. Y tiene que costar menos que antes, porque
        hacerla lleva menos horas. Si te piden lo mismo que hace unos años,
        pregunta en qué se va el tiempo.
      </p>
      <p>
        ¿No sabes en qué caso estás?{' '}
        <a href={withSlash(CONTACT_PATH)}>Cuéntanos qué haces</a> y te decimos si necesitas
        una web, cuál y por cuánto. Si creemos que no te hace falta, también te
        lo diremos.
      </p>
    </>
  ),
};

export const posts: BlogPost[] = [mereceLaPena, erroresContratarWeb, cuantoCuesta];

export const getPostBySlug = (slug: string) =>
  posts.find((post) => post.slug === slug);

export const getRelatedPosts = (slug: string, limit = 3) =>
  posts.filter((post) => post.slug !== slug).slice(0, limit);

export type { BlogPost } from './types';
export { BLOG_PATH, formatPostDate, getPostPath } from './types';
