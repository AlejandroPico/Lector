# Historial de versiones

## 2.14.0

Lector 2.14.0 añade «Traer texto» debajo de Añadir carpeta. Permite pegar contenido con título opcional e idioma y abrirlo como un documento TXT, conservando temas, apariencias, columnas, anotaciones, progreso y lectura en voz alta. El guardado del texto respeta la casilla habitual; no se consulta el portapapeles ni se descargan archivos automáticamente.

En la versión web, «Vista para traducir» presenta HTML normal para la función Traducir de Chrome o Edge. «Llevar al lector» devuelve un borrador que se revisa antes de abrirlo como copia. No cambia el original y conserva el idioma para narrar el resultado. La aparición del aviso y el servicio de traducción dependen del navegador; Lector no traduce ni envía fragmentos a una API por su cuenta. Las pruebas simulan los cambios de texto del navegador, sin acreditar su servicio real. Las aplicaciones nativas ofrecen pegar y leer, con la vista de traducción reservada al navegador.

La vista auxiliar usa memoria, mensajes del origen y pestaña esperados, un identificador aleatorio, contenido acotado y confirmación de recepción. No pone texto en la URL ni interpreta HTML pegado. No se añaden extensiones, servidores de apoyo ni importación automática por URL.

Interfaz en diez idiomas, favicon conservado y versiones Android/iOS actualizadas. Cast mantiene las capacidades y limitaciones de 2.13; esta actualización no cambia sus voces ni diagnostica los errores físicos de conexión pendientes.


## 2.13.1

Lector 2.13.1 corrige los accesos recortados en móvil y pantallas estrechas. Los seis controles de la derecha se reúnen en un panel «Herramientas» con iconos y nombres, apertura y cierre animados, navegación por teclado y desplazamiento sin barra visible. Funciona en vertical y horizontal; mantiene los controles centrales de lectura y devuelve los accesos a la barra al ampliar la pantalla, sin duplicarlos ni detener la narración. Respeta movimiento reducido y los diez idiomas.

La integración Cast de 2.13 se mantiene: el titular ha confirmado audio con Piper desde el PC en su Google Home de prueba y ha comunicado errores intermitentes de conexión pendientes de diagnóstico. Las voces del navegador siguen siendo de escucha local; Piper requiere el motor iniciado y usa voces distintas. El receptor continúa Unpublished en Google.


## 2.13.0

Lector 2.13.0 incorpora una primera integración Google Cast mediante receptor propio y selectores oficiales de Chrome de escritorio y APK Android.

Receptor registrado por el titular: ID 92B106F9, estado Unpublished. Solo pueden iniciarlo sus dispositivos autorizados hasta completar la prueba física y decidir su publicación en Google. El ID está incorporado a web y Android; el botón utiliza el selector oficial en plataformas compatibles. Ajustes → Emisión de audio informa del estado. Guía paso a paso: ACTIVAR_GOOGLE_CAST.md. El receptor público queda en https://alejandropico.github.io/Lector/receptor.html.

Audio real por fragmentos de Piper o API, confirmaciones por parte e integridad SHA-256 antes de reproducir. Se transfieren únicamente audio y metadatos permitidos a la sesión elegida, sin servidor local, direcciones IP, URL pública del audio, subida de libros o credenciales. Pantalla receptora discreta con título, autor, capítulo, cubierta y fragmento; pausa/reanudación y posición mediante el reproductor del receptor. Cancelar el selector conserva la reproducción local; desconectar detiene la remota sin cambiar de altavoz por sorpresa.

Las voces del navegador no son transmisibles. El emisor debe seguir abierto para generar los siguientes fragmentos; esta entrega no garantiza narración Cast con la pantalla bloqueada. No se implementan Matter, Alexa, AirPlay, iOS Cast o Cast desde Electron. La reproducción física, latencia, continuidad y memoria en modelos antiguos siguen pendientes de activar y probar el receptor registrado. Las pruebas con SDK controlado no acreditan funcionamiento en un dispositivo físico.

Interfaz en diez idiomas y paquetes habituales de escritorio, APK Android/TV firmado y AAB. iOS mantiene simulador y archivo sin firma, pendientes de la identidad Apple del titular. No se ha creado una cuenta ni pagado o publicado nada en consolas de proveedores.


## 2.12.0

Lector 2.12.0 añade organización por lotes en la biblioteca.

El botón «Organizar varios libros» activa la selección por fichas o casillas. «Seleccionar resultados» incluye todos los resultados del filtro, no solo los visibles; la selección se conserva al cambiar filtros. Se pueden corregir autor, etiquetas, serie y colecciones sin abrir ni modificar los archivos originales. Las etiquetas y colecciones admiten añadir, quitar o sustituir; la serie puede numerarse por orden alfabético de título.

«Revisar cambios» muestra por libro los valores anteriores y propuestos, con búsqueda y carga progresiva para catálogos grandes. Solo «Aplicar cambios» guarda el lote. Todos sus cambios y el registro de deshacer se guardan juntos: un conflicto o un error cancela la operación completa.

«Revisar último lote» permite deshacer después de revisar y también tras reiniciar. Se conserva un único lote; uno nuevo sustituye el anterior. Deshacer restaura únicamente los campos editados y se detiene si alguno ha cambiado después o si necesita una colección eliminada. Notas, posiciones, narración y archivos permanecen intactos. No se generan descargas ni se sincroniza el registro de deshacer.

Interfaz en diez idiomas y presentación adaptada a móvil y ordenador. Incluye los paquetes habituales de escritorio, APK Android/TV y AAB. iOS ofrece archivo sin firma y simulador, que requieren la identidad Apple del titular para distribución real. La emisión sigue pendiente.

## 2.11.0

Lector 2.11.0 añade vistas previas de capítulos y ubicaciones sin abandonar la página actual.

En el índice, el botón del ojo muestra una muestra del capítulo o subcapítulo. En Posición del libro, «Previsualizar ubicación» muestra una aproximación al porcentaje indicado. «Ir a esta ubicación» confirma el salto; cerrar conserva la lectura, su historial y el seguimiento de narración.

Las muestras se obtienen del documento local y solo presentan texto, sin ejecutar contenido ni cargar imágenes remotas. Los resultados tardíos se descartan al cerrar o abrir otro libro. La narración y las anotaciones continúan independientes del visor previo. Interfaz en diez idiomas y adaptación a ordenador, móvil y televisión con teclado.

Incluye los paquetes habituales de escritorio, APK Android/TV y AAB. iOS ofrece archivo sin firma y simulador, que requieren la identidad Apple del titular para distribución real.

## 2.10.0

Lector 2.10.0 permite pasar las hojas del libro sobre la mesa arrastrando sus esquinas superiores o inferiores con el ratón o el dedo.

La hoja acompaña el movimiento y, al soltar, completa el giro si se ha arrastrado lo suficiente o vuelve a su sitio. Volver hacia la esquina cancela; Escape también cancela un arrastre en curso. Hasta confirmar no cambia la posición, el historial ni el seguimiento de voz. El giro confirmado utiliza la navegación habitual y mantiene la narración.

Las caras de la hoja conservan texto e ilustraciones reales. Las páginas adyacentes del capítulo cargado se preparan sin mover el visor; al cruzar capítulos se muestra papel hasta confirmar y cargar el contenido de destino. No se precargan otros capítulos para un gesto cancelable.

Se puede desactivar en Tema → Libro sobre la mesa → Pasar página arrastrando una esquina. El texto sigue seleccionándose y las imágenes ampliándose fuera de esas esquinas. La edición de cámara tiene prioridad sobre el giro; no hay giro de esquina en lectura continua o minimalista. Sin transición suave o con movimiento reducido, el arrastre cambia de página al soltar sin animación. Los botones, teclado y cantos siguen disponibles.

Incluye diez idiomas y los paquetes habituales de escritorio, APK Android/TV y AAB. iOS ofrece archivo sin firma y simulador, que requieren la identidad Apple del titular para distribución real.

## 2.9.0

Lector 2.9.0 añade una cámara regulable para el libro sobre la mesa en móviles y tabletas de hasta 900 píxeles de anchura, en vertical y horizontal.

En Tema → Libro sobre la mesa → Cámara móvil se puede ampliar del 100 al 200 %, ajustar el encuadre horizontal y vertical o restablecerlo. En la vista de libro abierto, dos accesos encuadran la página izquierda o derecha sin cambiar la posición de lectura. El desplazamiento se limita al contenido para poder recuperar todos sus extremos.

Los gestos son opcionales: al activarlos se puede arrastrar y ampliar con dos dedos. «Terminar encuadre» devuelve la selección de texto y la consulta de imágenes; ese modo se desactiva al reiniciar. Zoom y posición se conservan localmente, con sincronización solo si se eligen preferencias. En ordenador y modo minimalista la cámara queda inactiva.

La cámara transforma el visor original y sus tapas sin modificar letra, columnas o paginación. La adaptación del paginador conserva sus medidas lógicas bajo el zoom. Menús, controles, notas y narración conservan su funcionamiento; los diez idiomas incluyen los nuevos ajustes.

Incluye los paquetes habituales de escritorio, APK Android/TV y AAB. iOS ofrece archivo sin firma y simulador, que requieren la identidad Apple del titular para distribución real.

## 2.8.0

La tapa pendiente se cancela al volver al punto narrado, abrir otro libro o abandonar la apariencia física. Se precisa el selector de «Mañana» en una comprobación de luz para que no dependa de la hora del día.

Lector 2.8.0 incorpora encuadernaciones de tapa dura, bolsillo y cuaderno para el libro sobre la mesa. Se eligen en Tema → Libro sobre la mesa → Encuadernación y se conservan entre sesiones. El modo minimalista mantiene su presentación.

Las cubiertas se abren y cierran como una pieza completa, con exterior, guarda interior y lomo articulado, en lugar de usar la animación de una hoja recortada. Los tres acabados ofrecen distintos cantos, lomos, radios y espesores; el cuaderno añade anillas. El texto y las ilustraciones siguen perteneciendo al visor original.

Se conservan la posición, las notas, la narración y la luz personalizada del papel. Las animaciones respetan el movimiento reducido y la opción de transición suave. La interfaz mantiene sus diez idiomas. Solo la preferencia de encuadernación puede incorporarse a la sincronización voluntaria, sin enviar fotografías ni libros.

Incluye los paquetes habituales de escritorio, APK Android/TV y AAB. iOS ofrece archivo sin firma y simulador, que requieren la identidad Apple del titular para distribución real.

## 2.7.0

Lector 2.7.0 añade luz y colores regulables del papel para todos los escenarios del libro sobre la mesa, incluidas las fotografías personales.

Tema → Libro sobre la mesa → Luz del papel permite activar la personalización, ajustar intensidad y calidez, invertir papel y texto o elegir ambos colores, incluido fondo negro y texto blanco o amarillo. La configuración viene desactivada para conservar el aspecto anterior, se guarda entre sesiones y puede restablecerse al entorno. Si el contraste elegido es bajo, se indica en los ajustes.

La iluminación cambia las hojas y el texto, incluidos los cantos y las hojas animadas. No aplica filtros a fotografías, ilustraciones o cubiertas ni modifica los colores de los menús. La lectura minimalista mantiene su presentación. Enlaces y resaltado narrado se adaptan al papel. Cambiar los colores conserva la narración y la ubicación.

Los diez idiomas de interfaz incluyen los nuevos controles. Los valores se validan al recuperar preferencias y pueden sincronizarse solo si el usuario elige esa categoría; las fotografías siguen siendo locales. Se estabiliza la preparación de la prueba de una voz guardada para esperar al arranque completo de la aplicación.

Incluye los paquetes habituales de escritorio, APK Android/TV y AAB. iOS ofrece archivo sin firma y simulador, que requieren la identidad Apple del titular para distribución real.


## 2.6.0

Lector 2.6.0 permite utilizar fotografías propias como escenarios del libro sobre la mesa.

En Tema → Libro sobre la mesa → Mis escenarios se añaden fotografías PNG, JPEG o WebP, se les asigna un nombre y se elige contraste automático, claro u oscuro para los controles. Las miniaturas aparecen junto a los escenarios incluidos. Se pueden renombrar y eliminar; quitar el escenario activo recupera Automático.

Las imágenes se preparan localmente, con un máximo de 20 MB y 40 megapíxeles de entrada y 2560 píxeles por lado en el recurso guardado. Se vuelven a codificar sin conservar los metadatos originales. Fotografías y miniaturas permanecen en el almacenamiento del navegador o aplicación, sin subirse, sincronizarse ni generar archivos en Descargas. La sincronización de preferencias no transmite la selección de una fotografía privada.

La actualización añade un almacén de recursos sin borrar libros, notas ni posiciones. Conserva la narración durante los cambios, los diez idiomas y el encuadre completo de los fondos. Incluye los paquetes de escritorio, APK Android/TV y AAB habituales; iOS sigue ofreciendo archivo sin firma y simulador.


## 2.5.0

Lector 2.5.0 añade Diagnóstico de voces en los ajustes de las voces del navegador o sistema.

Permite filtrar por idioma y región, elegir entre 1 y 25 voces y escuchar una muestra editable de hasta 200 caracteres. Cada voz se prueba exactamente con su identificador y región, sin sustituciones ni reintentos automáticos. Presenta finalización sin error comunicado, fallo con su código, ausencia de respuesta, cancelación o voz ya no disponible.

No inicia pruebas al abrir el menú ni modifica la voz elegida. Rechaza comenzar durante una lectura activa o pausada y evita iniciar narración durante la prueba. Cerrar la ventana, cancelar o salir a segundo plano detiene el diagnóstico. Cada muestra tiene un límite de espera; las restantes no se reproducen tras cancelar. Los resultados permanecen solo durante la sesión.

Las voces de red pueden enviar la muestra al proveedor y necesitar conexión. El navegador informa de errores, no garantiza calidad audible; los resultados dependen del perfil y dispositivo actuales. No instala ni traslada voces de Edge a Chrome o Android, ni utiliza APIs de pago para el diagnóstico. Conserva la IA local opcional de 2.4, narración nativa Android en segundo plano, datos y diez idiomas.

Incluye los paquetes de escritorio, APK Android/TV y AAB habituales. iOS conserva archivo sin firma y simulador; requiere la identidad Apple del titular.


## 2.4.0

Lector 2.4.0 incorpora contexto mediante IA local del navegador cuando el equipo y el idioma lo permiten. Se comprueba la disponibilidad sin descargar ni generar; la primera consulta avisa si necesita descargar el modelo y permite cancelar. No requiere clave ni facturación por consulta. Chrome admite actualmente entrada/salida en español, inglés, francés, alemán y japonés; no está disponible en todos los dispositivos ni en Android/iOS.

El fragmento visible sigue siendo revisable y limitado a 3000 caracteres. No se envían libros completos. Cada consulta usa una sesión aislada que se libera al terminar. Explicaciones y traducciones generadas se distinguen de las definiciones del diccionario. Se conservan Ollama y la API compatible, las claves solo durante la sesión y la cancelación de respuestas antiguas. Sin motor listo, En contexto aparece atenuado pero permite abrir la configuración.

Las cuentas gratuitas de chats web no se utilizan como APIs. Ollama requiere un servicio/modelo propios y configuración sin nube si se desea uso local. Ningún motor se inicia por abrir Ajustes. Conserva diez idiomas de interfaz, narración y datos.

Incluye paquetes de escritorio, APK Android/TV y AAB. El archivo iOS sigue sin firma y requiere la identidad Apple del titular.


## 2.3.0

Consultar una palabra abre una burbuja anclada con definición breve y categorías gramaticales documentadas, cierre y ampliación a la consulta completa. No desplaza la lectura ni reinicia la voz al descartarla. Sin instalación previa, la búsqueda explícita utiliza bloques verificados del diccionario del proyecto; la instalación completa sigue siendo voluntaria para disponer de definiciones y gramática sin conexión. Conserva paquetes propios, vocabulario y datos existentes. Los diez recursos incorporan las categorías proporcionadas por Wiktextract, sin deducirlas mediante IA ni inventarlas para recursos antiguos que no las incluyen.

## 2.2.0

Lateral de altura completa con deslizamiento de medio segundo y cabecera con favicon y Lector. Tanto el favicon como la X lo recogen; respeta movimiento reducido. Lateral y Ajustes permiten desplazarse con rueda, teclado o gestos sin barras visibles.

El visor ampliado adopta las proporciones exactas de la imagen, sin marco, barra ni márgenes interiores. Cierre superpuesto, clic fuera y Escape; zoom con rueda, pellizco, doble clic y teclado, arrastre y reajuste al girar la pantalla. La cubierta del libro físico oculta también la pintura de los iframes y las hojas en móvil, tanto en página individual como en libro abierto. Conserva narración y datos.

## 2.1.0

La aplicación Android mantiene su motor de síntesis y toda la cola de narración en un servicio de audio, independiente de la página. Avanza entre frases y capítulos con la pantalla apagada; ofrece pausa/reanudación, retrocesos acumulables de unos diez segundos y parada desde notificaciones, bloqueo y controles multimedia compatibles. Muestra título, capítulo, autor y cubierta proporcionada por el libro. Pausa al perder audio o desconectar auriculares, libera recursos al pausar y respeta el temporizador nativo. Sincroniza estado/posición al volver y conserva un ancla local para recuperar avances tras una interrupción del proceso.

Aplica a **Voces del sistema del APK Android**. El navegador/PWA y la narración mediante proveedores externos mantienen sus restricciones actuales; no se garantiza ese mismo comportamiento en ellos ni se cambia la calidad del motor instalado. La estimación de diez segundos usa texto y velocidad, porque el motor TTS no proporciona una pista temporal exacta. Ver [guía de prueba](LECTURA_SEGUNDO_PLANO.md).

## 2.0.0

Cubierta cerrada sin superposición de hojas o texto. Interfaz nocturna de texto claro con superficies coherentes y colores del papel independientes. Doce opciones de entorno con Terraza de olivo, icono de oficina diferenciado y selector más compacto. Fondos expandidos completos, sin recorte, también en pantallas panorámicas. Mantiene datos, voz, diez idiomas y distribución multiplataforma. Las [propuestas futuras](IDEAS_2_0.md) quedan pendientes de selección.

## 1.11.0

Biblioteca sin doble ficha para el mismo archivo leído y catalogado; listas compactas, sin papelera, y campo de colecciones que filtra y crea con Intro. Tema incorpora el cambio de apariencia y miniaturas de todos los entornos, con cuatro nuevas maderas. Libro proporcional y redimensionable, barras transparentes y navegación por los cantos; página individual en móvil con selección del lado contiguo y alternativa de libro abierto. Se mantienen notas, progreso, voz y diez idiomas.

## 1.10.0

- Portadas completas y carga automática de las visibles con permisos ya concedidos; cola y preferencia desactivable. La enumeración de carpetas sigue sin leer contenidos.
- Fichas de cubierta con persiana accesible para ratón, teclado y tacto, tamaño ajustable y desplazamiento sin barra. Recuento trasladado a Filtros.
- Gestor completo de colecciones y referencia de ubicación por carpeta. Ruta absoluta en escritorio; referencia editable en web por límites del navegador.
- Lateral más compacto y separador entre recientes y libros sin leer, manteniendo su orden.
- 24 colores de notas con muestras. Anotaciones coincidentes y anidadas independientes, líneas diferenciadas y selección de nota al pulsar un solapamiento. Sincronización conserva todos los colores.
- Cuatro temas positivos nuevos. Ajustes replegados al cargar y estado de expansión conservado durante la sesión.
- Apariencia opcional de libro físico, cubierta, tapa final, escenarios fotográficos, lomo, cantos según progreso y hojas animadas con contenido real. Una página móvil y dos en escritorio, respeto por movimiento reducido y continuidad de voz.
- Interfaz en diez idiomas y versiones coherentes de todas las plataformas.

## 1.9.1

- Prueba de voz independiente de las asignaciones del narrador guardadas por libro, tanto para navegador como para API. La narración real conserva el reparto.
- Idioma exacto de la voz seleccionada y prioridad regional en selección automática.
- Voz guardada no disponible identificada en el menú; no se cambia silenciosamente por la automática. Errores con nombre de voz, código y contexto del navegador.
- Diez idiomas y versiones coherentes de web, escritorio, Android e iOS. Guía de Microsoft/Edge y límite de las voces online entre navegadores.

## 1.9.0

- Manifest e iconos para instalación web; sin caché ni copias automáticas.
- Electron con origen seguro, aislamiento de Node, apertura de ebooks, carpetas de lectura y guardados mediante selectores del sistema. Instaladores Windows, macOS Intel/Apple Silicon y Linux.
- Android/Android TV firmado, entrada de mando y banner; voz del sistema, controles y servicio multimedia. iPhone/iPad con voz nativa, selectores y audio en segundo plano.
- Carpetas persistentes enumeradas sin leer libros; lectura del archivo elegido, restauración de referencias y exportación explícita. Datos independientes por instalación.
- Privacidad, licencias incluidas, metadatos y proyectos para preparar tiendas. No se publican en tiendas ni se simulan certificados Apple/Microsoft.
- Compilaciones reproducibles en GitHub con APK, AAB, instaladores de escritorio y archivo iOS sin firma; sumas SHA-256. Emisión aplazada.

## 1.8.0

- Navegación manual independiente de la narración: la vista no vuelve sola al terminar un fragmento.
- Botón temporal para volver al punto narrado, sin detener audio ni cambiar dimensiones; lectura continua, móvil, zen y pausa.
- Publicada y verificada en main antes de iniciar 1.9: 81 pruebas unitarias, 118 de navegador y comprobación con audio real en producción.

## 1.3.0

- Temporizador configurable y apagado inicialmente; retroceso a una frase anterior, incluso entre capítulos. El audio de API admite retroceso por segundos; el del navegador usa una aproximación por frases.
- Pronunciaciones literales personales, opcionales y persistentes, con conservación del texto y sus posiciones de resaltado. Las abreviaturas configuradas pueden mantener unida la frase.
- Tarifa y moneda configurables, reserva de gasto estimado antes de enviar cada fragmento, límite independiente de caracteres y tamaño de respuesta. Contadores locales persistentes, caché de sesión para evitar regeneraciones y distinción de peticiones sin tarifa.
- Generación deliberada por capítulos con el servicio de voz configurado, cancelación, archivo WAV completo y almacenamiento local opcional. Reproducción y guardado en un destino elegido; no hay descargas automáticas ni exportación ficticia de voces del navegador.
- Si falta espacio, el capítulo generado queda disponible durante la sesión para guardarlo. La facturación real depende del proveedor; cancelar no garantiza anular un cargo ya iniciado.

## 1.2.0

- Revisión de PDF desde los ajustes: lectura por coordenadas, columnas automáticas o manuales y omisión opcional de encabezados y pies repetidos.
- OCR local con Tesseract, diez modelos servidos desde el proyecto y carga solo al iniciar; progreso, cancelación y tandas de hasta 50 páginas.
- Texto reconocido diferenciado del original, editable antes de aplicarlo y conservado en el navegador; acceso a la imagen original y restauración por página.
- El PDF original no se modifica. Diseños complejos y errores de reconocimiento requieren revisión; cambiar el texto puede desplazar anotaciones existentes.

## 1.1.0

- Apartado Idiomas y contexto dentro de los ajustes y su buscador, con interfaz en los diez idiomas.
- Lectura bilingüe con traducción aportada por el usuario, capítulos emparejables, desplazamiento y vinculaciones de párrafos; archivo y alineación guardados opcionalmente en el navegador.
- Narración del original, resaltado en la vista paralela y retorno mediante las ubicaciones del ebook. Conservación de saltos de línea y texto de listas/citas.
- Consulta contextual y traducción de fragmentos con vista previa y envío explícito; adaptadores Ollama y Chat Completions, desactivados inicialmente, claves de sesión y cancelación.
- Definición de diccionario separada de las respuestas generadas, con atribución y licencia.
- Actualización del almacenamiento a versión 6 conservando libros, notas y diccionarios anteriores.

## 1.0.0

- Evitar recalcular páginas mientras el documento de un capítulo todavía está cargándose; comprobado con navegación y reanudación repetidas.
- Lateral con biblioteca completa y libros recientes, sin filtros ni herramientas de catálogo.
- Biblioteca con barra compacta, filtros en ventana propia y gestión de carpetas y colecciones aparte.
- Ajustes centrales compartidos con accesos directos, buscador y lectura continua junto a columnas.
- Numeración estable 1.0; el antiguo bloque 0.11 pasa a 1.1.

## 0.10.0

- Diez paquetes Wiktionary opcionales, con 6.449.866 entradas normalizadas y licencias/procedencia documentadas.
- Consulta sin conexión con idioma automático del libro o selección manual; catalán e hindi indican definiciones en inglés.
- Instalación por bloques, verificaciones SHA-256 de datos comprimidos o descomprimidos, progreso y cancelación con limpieza de datos parciales.
- Carpeta diccionarios con detección al compilar; importación de JSON propios a IndexedDB, conservando importaciones antiguas.
- Vocabulario personal con definiciones, procedencia, notas y estado aprendido; permanece al retirar un paquete.
- Normalización Unicode para conservar tildes y marcas del hindi, y variantes ortográficas simplificadas/tradicionales del chino.
- Pruebas de cobertura e integridad, instalación real, consulta offline, cancelación, datos inválidos, persistencia y móvil.

## 0.9.0

- Subrayados y fondos resaltados en cinco colores, con visibilidad configurable.
- Edición de notas y marcas existentes conservando identificador y ancla del ebook.
- Cuaderno común a los libros guardados, con búsqueda, filtros y navegación a citas.
- Copia de citas con autor, título y ubicación estable.
- Vista previa de exportación Markdown/JSON, elección explícita de destino y vista de impresión para guardar PDF.
- Ninguna descarga al abrir el cuaderno o la exportación; alternativa de descarga solo mediante su botón explícito.
- Comprobaciones de colores, persistencia, edición entre libros, procedencia y exportación segura de texto.

## 0.8.0

- Reconciliación del catálogo por identidad y estructura, con recuento de altas, cambios, bajas y entradas conservadas.
- Reutilización de metadatos y cubiertas sin leer archivos; invalidación de cachés cuando cambia una referencia de archivo.
- Cola secuencial de portadas visibles, apagada inicialmente, con parada y reanudación.
- Obtención anticipada de cubiertas incrustadas como opción independiente, también apagada.
- Pruebas de actualización sin lecturas de contenido, conservación de la organización y cancelación de portadas.

## 0.7.0

- Filtros combinables por autor, serie, género, etiquetas, idioma, formato, estado y colección.
- Estados pendiente, leyendo, terminado y abandonado; colecciones virtuales sin mover archivos.
- Organización por libro con correcciones locales del catálogo, independientes de notas y posiciones.
- Series Calibre y EPUB3 con orden numérico; géneros de columnas personalizadas y etiquetas OPF.
- Carga explícita y cancelable de metadatos de las filas mostradas, sin leer ebooks ni cubiertas.
- Revisión de posibles duplicados por metadatos o huellas ya conocidas, sin eliminación ni fusión.
- Conservación de la organización al actualizar carpetas Calibre y añadir formatos.
- Detalles opcionales de biblioteca y controles traducidos a los diez idiomas.
- Pruebas de catálogos de 5.000 entradas, persistencia, ediciones, formatos, móvil y cancelación.

## 0.6.0

- Flujo vertical con narración suavizada, seguimiento por palabras y pausa real del desplazamiento.
- Alternativa estimada cuando la voz no informa de las palabras y seguimiento por progreso del audio externo.
- Continuación entre capítulos mediante rueda, flechas y narración.
- Modo televisión con escala ajustable, navegación de foco y gamepads compatibles con el navegador.
- Historial de retorno por libro para índice, búsquedas, notas y enlaces.
- Anclas de texto persistentes que evitan reabrir la página anterior en espacios partidos entre páginas.
- Ubicaciones y tiempos estimados de capítulo/libro opcionales, apagados inicialmente.

## 0.5.0

- Interruptor mínimo entre títulos y portadas, con vistas guardadas.
- Biblioteca flotante ampliada: misma colección, búsqueda y formatos; vista independiente del panel lateral.
- Cubierta inicial grande, centrada y ajustada a la pantalla; zoom, acceso al texto y opción de desactivarla.
- Conservación de la posición de lectura y salto de la cubierta nativa al empezar, sin modificar los índices internos del ebook.
- Portadas en caché para los libros abiertos y carga bajo demanda para carpetas; prioridad a cubierta externa de Calibre del libro elegido.
- Pruebas de apertura, reanudación, audio desde cubierta, biblioteca y ausencia de lecturas masivas.

## 0.4.0

- Ajustes por categorías y acceso a controles secundarios desde la rueda dentada en móvil.
- Ocho temas meteorológicos y emocionales nuevos, hasta 20 opciones en total.
- Editor de temas personales con vista previa, guardado, edición, eliminación, copia e importación.
- Márgenes exteriores y de página ajustables; guionado por idioma opcional, apagado inicialmente.
- Carpeta fuentes con detección automática al compilar e importación de fuentes personales con persistencia en el navegador.
- Traducciones de los controles nuevos a los diez idiomas y pruebas de restauración de temas/fuentes.

## 0.3.0

- Controles de documento y narración centrados; Play circular.
- Seguimiento de palabras y avance inmediato al alcanzar una nueva página.
- Fragmentos por página para voces sin eventos de palabra y audio de API.
- Pulsar una palabra durante la narración continúa exactamente desde ella.
- Resaltado de palabra/frase, seguimiento y lectura al pulsar configurables por separado.
- Comprobaciones de posición, paso de página y persistencia de opciones.

## 0.2.0

- Temas, tipografías, diez idiomas, biblioteca de carpetas Calibre y gestos de imagen.
