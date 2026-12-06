// Textos de la interfaz en español e inglés.
// - Elementos con data-i18n="clave" → se sustituye su texto.
// - data-i18n-ph="clave" → placeholder; data-i18n-title="clave" → title.
// - Bloques largos: data-lang="es" / data-lang="en" (se oculta el idioma no activo por CSS).

const TEXTOS = {
  es: {
    "nav.inicio": "Inicio", "nav.asociacion": "¿Qué es AECAME?", "nav.actividades": "Actividades",
    "nav.catalogo": "Catálogo", "nav.mapa": "Mapa", "nav.socios": "Hazte socio", "nav.contacto": "Contacto",
    "nav.acceso": "Acceso socios", "nav.panel": "Mi panel", "nav.admin": "Administración", "nav.salir": "Salir",
    "nav.menu": "Menú",
    "pie.privacidad": "Privacidad", "pie.legal": "Aviso legal", "pie.nombre": "Asociación Española de Caracterización Mecánica Experimental",

    "comun.cargando": "Cargando…", "comun.guardar": "Guardar", "comun.cancelar": "Cancelar", "comun.editar": "Editar",
    "comun.borrar": "Borrar", "comun.nuevo": "Nuevo", "comun.enviar": "Enviar", "comun.buscar": "Buscar",
    "comun.ver": "Ver", "comun.volver": "Volver", "comun.si": "Sí", "comun.no": "No", "comun.todos": "Todos",
    "comun.anterior": "Anterior", "comun.siguiente": "Siguiente", "comun.guardado": "Guardado correctamente.",
    "comun.error": "Se ha producido un error", "comun.confirmarBorrar": "¿Seguro que quieres borrarlo? No se puede deshacer.",
    "comun.demo": "Versión de demostración: los datos son de ejemplo y los cambios solo se guardan en este navegador.", "comun.demoReiniciar": "Restablecer datos de ejemplo",
    "auth.demoTitulo": "Acceso de prueba", "auth.demoTexto": "En esta versión de demostración puedes entrar con:", "auth.demoUsuario": "Usuario", "auth.demoEntrar": "Entrar como usuario de prueba",
    "comun.sinServidor": "Esta función necesita el servidor de datos, que aún no está conectado en esta versión de demostración.",
    "comun.vacio": "No hay resultados.", "comun.leerMas": "Leer más", "comun.pendiente": "Contenido pendiente de redactar por la junta.",

    "cat.titulo": "Catálogo de equipos de ensayo", "cat.buscarPh": "Buscar por fabricante, modelo, norma, laboratorio…",
    "cat.tipo": "Tipo de ensayo", "cat.todosTipos": "Todos los tipos", "cat.comunidad": "Comunidad autónoma",
    "cat.todasCom": "Todas las comunidades", "cat.capMin": "Capacidad mínima (kN)", "cat.servicio": "Ofrece servicio externo",
    "cat.resultado": "equipo", "cat.resultados": "equipos", "cat.capacidad": "Capacidad", "cat.laboratorio": "Laboratorio", "cat.temperatura": "Temperatura",
    "cat.normas": "Normas", "cat.anio": "Año", "cat.ficha": "Ficha técnica (PDF)", "cat.servicioSi": "Disponible para servicios externos",
    "cat.contactar": "Contactar con el laboratorio", "cat.equiposLab": "Equipos de este laboratorio", "cat.verLab": "Ver laboratorio",
    "cat.web": "Web", "cat.direccion": "Dirección", "cat.institucion": "Institución",
    "cat.mostrando": "{a}-{b} de {n} resultados", "cat.mostrandoUno": "1 resultado", "cat.para": "para",
    "cat.ordenar": "Ordenar por", "orden.destacados": "Destacados", "orden.recientes": "Más recientes",
    "orden.capDesc": "Capacidad: de mayor a menor", "orden.capAsc": "Capacidad: de menor a mayor", "orden.fabricante": "Fabricante: A-Z",
    "cat.filtros": "Filtros", "cat.borrarFiltros": "Borrar filtros", "cat.fabricante": "Fabricante", "cat.rangoCap": "Capacidad",
    "cat.cualquiera": "Cualquiera", "cat.hasta": "Hasta {x} kN", "cat.entre": "{x} a {y} kN", "cat.desde": "{x} kN o más",
    "cat.verMas": "Ver más", "cat.verMenos": "Ver menos", "cat.vistaRejilla": "Vista en cuadrícula", "cat.vistaLista": "Vista en lista",
    "cat.visitaLab": "Visita el laboratorio {x}", "cat.acercaDe": "Acerca de este equipo", "cat.otrosLab": "Más equipos de este laboratorio",
    "cat.similares": "Equipos similares en otros laboratorios", "cat.consultar": "Contactar para reservar", "cat.ubicadoEn": "Ubicado en",
    "cat.servicioNo": "Uso interno: consulta condiciones con el laboratorio", "cat.respuesta": "El responsable te responderá por correo electrónico.",
    "cat.sinResultados": "No hay equipos que coincidan con tu búsqueda.", "cat.prueba": "Prueba a quitar algún filtro o a buscar con otras palabras.",
    "cat.buscarBoton": "Buscar en el catálogo", "cat.imagenMuestra": "Imagen de muestra, no es una foto del equipo real", "cat.servicioCorto": "Servicio externo",
    "cat.vistaMapa": "Vista en mapa", "cat.sinUbicacion": "{n} equipos sin ubicación en el mapa", "cat.nEquipos": "{n} equipos", "cat.unEquipo": "1 equipo",
    "cat.verTodosLab": "Ver todos en este laboratorio", "cat.ultimos": "Últimos equipos añadidos",

    "nav.repositorios": "Repositorios", "panel.datos": "Mis datos",
    "rep.titulo": "Repositorios de datos de ensayo",
    "rep.intro": "Bases de datos de ensayos mecánicos aportadas por los socios. Busca un material para ver qué propiedades hay medidas, consulta cada repositorio y descarga los datos completos. Para aportar resultados nuevos, descarga la plantilla del ensayo, rellénala y súbela.",
    "rep.buscarMaterial": "Buscar material", "rep.buscarPh": "Busca un material: S355, 6061, Ti-6Al-4V, PA6…", "rep.ensayo": "Ensayo",
    "rep.todosEnsayos": "Todos los ensayos", "rep.otroFormato": "Otro formato (solo descarga)",
    "rep.unRepositorio": "1 repositorio", "rep.nRepositorios": "{n} repositorios", "rep.unRegistro": "1 registro", "rep.nRegistros": "{n} registros", "rep.registros": "Registros",
    "rep.sinResultados": "No hay repositorios que coincidan con la búsqueda.", "rep.vacio": "Todavía no hay repositorios publicados. ¡Sé el primero en aportar datos!",
    "rep.materialesDisp": "Materiales con datos", "rep.disponibles": "Datos disponibles para «{x}»",
    "rep.sinDatosNum": "Los repositorios encontrados no tienen valores numéricos para este material.",
    "rep.descargarResultados": "Descargar todos los datos de estos resultados:", "rep.soloArchivo": "{n} repositorio(s) en otro formato: descárgalos desde su ficha.",
    "rep.subir": "Subir datos", "rep.loginSubir": "Entra como socio para subir datos", "rep.pendienteSubir": "Podrás subir datos cuando la junta apruebe tu cuenta.",
    "rep.plantillas": "Plantillas para aportar datos",
    "rep.plantillasIntro": "Cada tipo de ensayo tiene una plantilla con columnas fijas, para que los datos de distintos laboratorios se puedan combinar y comparar.",
    "rep.paso1": "Descarga la plantilla del ensayo (Excel o CSV).",
    "rep.paso2": "Rellena una fila por probeta o resultado, sin cambiar los nombres de las columnas. La fila de ejemplo y las que empiezan por # se ignoran.",
    "rep.paso3": "Pulsa «Subir datos», elige el tipo de ensayo y el fichero: la web lo revisa antes de publicarlo. Para añadir resultados a un repositorio tuyo, edítalo y sube otro fichero.",
    "rep.verColumnas": "Ver columnas", "rep.columna": "Columna", "rep.descripcionCol": "Descripción", "rep.unidad": "Unidad", "rep.tipoDato": "Tipo",
    "rep.obligatoria": "Obligatoria", "rep.numero": "número", "rep.texto": "texto", "rep.plantilla": "Plantilla",
    "rep.instr1": "Rellena una fila por probeta o resultado. No cambies los nombres de las columnas de la fila de cabecera.",
    "rep.instr2": "Las filas que empiezan por # (como la de ejemplo) se ignoran. Deja vacías las columnas que no midas.",
    "rep.instr3": "Escribe los números sin unidades (con coma o punto decimal): cada columna tiene su unidad, indicada en las instrucciones.",
    "rep.instr4": "Súbela en la sección Repositorios de la web de AECAME (Excel o CSV).",
    "rep.material": "Material", "rep.propiedad": "Propiedad", "rep.n": "n", "rep.min": "Mín.", "rep.media": "Media", "rep.max": "Máx.",
    "rep.temperatura": "Temperatura", "rep.fuentes": "Repositorios",
    "rep.tituloCampo": "Título", "rep.tituloEn": "Título en inglés (opcional)", "rep.tipoDatos": "Tipo de datos", "rep.fichero": "Fichero de datos",
    "rep.ficheroAyuda": "Plantilla rellena en Excel (.xlsx, .ods) o CSV.",
    "rep.ficheroOtro": "Cualquier formato (ZIP, Excel, curvas en texto…), máximo 50 MB. Solo se podrá descargar: no aparecerá en los resúmenes por propiedad.",
    "rep.descargaPlantilla": "Descargar plantilla:", "rep.queHacer": "¿Qué hacer con los datos nuevos?",
    "rep.anadir": "Añadirlos a los que ya hay", "rep.sustituir": "Sustituir todos los datos actuales",
    "rep.materialesCampo": "Materiales (separados por ;)", "rep.materialesPh": "p. ej. S355J2; AA 6061-T6",
    "rep.licencia": "Licencia", "rep.referencia": "Referencia o DOI", "rep.referenciaPh": "Artículo, informe o DOI para citar los datos",
    "rep.descripcionCampo": "Descripción", "rep.descripcionPh": "Origen de los datos, probetas, equipo y condiciones de ensayo…",
    "rep.hayErrores": "Revisa el fichero: hay errores.", "rep.leidas": "Fichero correcto: {n} filas y {m} materiales.", "rep.yMas": "… y {n} filas más.",
    "rep.sinCabecera": "No se encuentra la fila de cabecera con los nombres de las columnas.",
    "rep.colsDesconocidas": "Columnas que no son de la plantilla (se ignoran): {x}", "rep.faltanCols": "Faltan columnas obligatorias: {x}",
    "rep.noNumero": "Fila {fila}, columna {col}: «{v}» no es un número.", "rep.falta": "Fila {fila}: falta el dato obligatorio «{col}».",
    "rep.sinFilas": "El fichero no tiene filas de datos.", "rep.formatoNoValido": "Formato no admitido: usa Excel (.xlsx, .ods) o CSV.",
    "rep.errorExcel": "No se pudo cargar el lector de Excel. Comprueba la conexión o usa CSV.", "rep.archivo": "archivo descargable",
    "rep.autor": "Aportado por", "rep.publicado": "Publicado", "rep.actualizado": "Actualizado",
    "rep.resumen": "Resumen por propiedad", "rep.datos": "Datos", "rep.primeras": "Se muestran las primeras {n} filas de {total}. Descarga los datos para verlas todas.",
    "rep.descargarDatos": "Descargar los datos completos", "rep.descargarArchivo": "Descargar archivo",
    "rep.citar": "Si usas estos datos, cita su origen y respeta la licencia.", "rep.editarDatos": "Editar o añadir datos",
    "lic.cc_by": "CC BY 4.0 (citar la fuente)", "lic.cc_by_sa": "CC BY-SA 4.0 (citar y compartir igual)", "lic.cc_by_nc": "CC BY-NC 4.0 (sin uso comercial)",
    "lic.cc0": "CC0 (dominio público)", "lic.consultar": "Consultar con el autor",

    "mapa.titulo": "Mapa de laboratorios", "mapa.equipos": "equipos",

    "contacto.titulo": "Contacto", "contacto.nombre": "Nombre y apellidos", "contacto.email": "Correo electrónico",
    "contacto.institucion": "Institución / empresa", "contacto.telefono": "Teléfono", "contacto.asunto": "Asunto",
    "contacto.texto": "Mensaje", "contacto.privacidad": "He leído y acepto la política de privacidad",
    "contacto.enviado": "Mensaje enviado. El destinatario te responderá por correo electrónico.",
    "contacto.aviso": "Tu mensaje llegará al responsable sin que su correo se publique en la web.",

    "auth.email": "Correo electrónico", "auth.pass": "Contraseña", "auth.pass2": "Repite la contraseña",
    "auth.entrar": "Entrar", "auth.olvido": "¿Has olvidado la contraseña?", "auth.noCuenta": "¿Aún no tienes cuenta?",
    "auth.registrate": "Regístrate", "auth.yaCuenta": "¿Ya tienes cuenta?", "auth.registro": "Registro de socios",
    "auth.nombre": "Nombre y apellidos", "auth.institucion": "Institución", "auth.cargo": "Cargo / puesto",
    "auth.crear": "Crear cuenta", "auth.registroInfo": "Tras registrarte, la junta revisará tu solicitud. Cuando sea aprobada podrás publicar tu laboratorio y sus equipos.",
    "auth.recuperar": "Recuperar contraseña", "auth.recuperarInfo": "Te enviaremos un correo con un enlace para crear una contraseña nueva.",
    "auth.recuperarOk": "Si el correo está registrado, recibirás un enlace en unos minutos.",
    "auth.errorLogin": "Correo o contraseña incorrectos.", "auth.passCorta": "La contraseña debe tener al menos 8 caracteres.",
    "auth.passDistinta": "Las contraseñas no coinciden.",

    "panel.titulo": "Mi panel", "panel.perfil": "Mi perfil", "panel.labs": "Mis laboratorios", "panel.equipos": "Mis equipos",
    "panel.mensajes": "Mensajes", "panel.pendiente": "Tu cuenta está pendiente de aprobación por la junta. Recibirás un correo cuando puedas publicar tu laboratorio y sus equipos.",
    "panel.cambiarPass": "Cambiar contraseña", "panel.passActual": "Contraseña actual", "panel.passNueva": "Contraseña nueva",
    "panel.borrarCuenta": "Borrar mi cuenta", "panel.borrarCuentaConf": "Se borrarán tu cuenta, tus laboratorios y sus equipos. ¿Continuar?",
    "panel.nuevoLab": "Añadir laboratorio", "panel.nuevoEquipo": "Añadir equipo", "panel.sinLabs": "Primero da de alta un laboratorio.",
    "panel.ubicacion": "Ubicación (haz clic en el mapa)", "panel.descripcion": "Descripción", "panel.descripcionEn": "Descripción en inglés (opcional)",
    "panel.nombreLab": "Nombre del laboratorio", "panel.acronimo": "Acrónimo del laboratorio", "panel.acronimoPh": "p. ej. LEM", "panel.departamento": "Departamento / grupo", "panel.ciudad": "Ciudad",
    "panel.fabricante": "Fabricante", "panel.modelo": "Modelo", "panel.capKn": "Capacidad (kN)", "panel.capTexto": "Capacidad (otras unidades, p. ej. 450 J, HV)",
    "panel.tempMin": "Temperatura mínima (°C)", "panel.tempMax": "Temperatura máxima (°C)", "panel.normasPh": "p. ej. ISO 6892-1, ASTM E8",
    "panel.foto": "Foto (JPG/PNG/WebP, máx. 5 MB)", "panel.fichaPdf": "Ficha técnica (PDF, máx. 10 MB)", "panel.oculta": "Oculta por moderación",
    "panel.sinMensajes": "No tienes mensajes.", "panel.marcarLeido": "Marcar como leído", "panel.responder": "Responder",
    "panel.nuevo": "Nuevo", "panel.de": "De",

    "admin.titulo": "Administración", "admin.usuarios": "Usuarios", "admin.equipos": "Equipos", "admin.noticias": "Noticias y eventos",
    "admin.mensajes": "Mensajes a la asociación", "admin.estadisticas": "Estadísticas", "admin.exportar": "Exportar",
    "admin.aprobar": "Aprobar", "admin.aprobado": "aprobado", "admin.revocar": "Revocar", "admin.hacerAdmin": "Hacer admin", "admin.quitarAdmin": "Quitar admin",
    "admin.pendientes": "Pendientes de aprobación", "admin.ocultar": "Ocultar", "admin.mostrar": "Mostrar",
    "admin.exportEquipos": "Descargar catálogo de equipos (CSV/Excel)", "admin.exportUsuarios": "Descargar listado de socios (CSV/Excel)",
    "admin.porTipo": "Equipos por tipo de ensayo", "admin.porComunidad": "Laboratorios por comunidad autónoma",
    "admin.noAutorizado": "Esta página es solo para administradores.", "admin.publicada": "Publicada", "admin.fecha": "Fecha",
    "admin.titular": "Título", "admin.resumen": "Resumen", "admin.cuerpo": "Texto", "admin.lugar": "Lugar", "admin.enlace": "Enlace",
    "admin.imagen": "Imagen", "admin.tituloEn": "Título (inglés)", "admin.resumenEn": "Resumen (inglés)", "admin.cuerpoEn": "Texto (inglés)",
    "admin.noticia": "Noticia", "admin.evento": "Evento",

    "act.proximos": "Próximos eventos", "act.noticias": "Noticias", "act.titulo": "Actividades",

    "tipo.universal": "Máquina universal de ensayos", "tipo.traccion": "Tracción", "tipo.compresion": "Compresión",
    "tipo.flexion": "Flexión", "tipo.fatiga": "Fatiga", "tipo.fractura": "Mecánica de la fractura", "tipo.impacto": "Impacto (Charpy/Izod/caída de peso)",
    "tipo.dureza": "Dureza", "tipo.fluencia": "Fluencia", "tipo.torsion": "Torsión", "tipo.biaxial": "Ensayo biaxial / multiaxial",
    "tipo.alta_velocidad": "Alta velocidad de deformación (Hopkinson)", "tipo.dma": "Análisis dinamomecánico (DMA)", "tipo.tribologia": "Tribología / desgaste",
    "tipo.nanoindentacion": "Nanoindentación", "tipo.dic": "Correlación digital de imágenes (DIC)", "tipo.extensometria": "Extensometría",
    "tipo.emision_acustica": "Emisión acústica", "tipo.termografia": "Termografía", "tipo.ultrasonidos": "Ultrasonidos",
    "tipo.climatica": "Cámara climática / ambiental", "tipo.otro": "Otro",

    "ccaa.andalucia": "Andalucía", "ccaa.aragon": "Aragón", "ccaa.asturias": "Asturias", "ccaa.baleares": "Illes Balears",
    "ccaa.canarias": "Canarias", "ccaa.cantabria": "Cantabria", "ccaa.castilla_la_mancha": "Castilla-La Mancha",
    "ccaa.castilla_y_leon": "Castilla y León", "ccaa.cataluna": "Cataluña", "ccaa.ceuta": "Ceuta", "ccaa.extremadura": "Extremadura",
    "ccaa.galicia": "Galicia", "ccaa.la_rioja": "La Rioja", "ccaa.madrid": "Comunidad de Madrid", "ccaa.melilla": "Melilla",
    "ccaa.murcia": "Región de Murcia", "ccaa.navarra": "Navarra", "ccaa.pais_vasco": "País Vasco", "ccaa.valencia": "Comunitat Valenciana",
  },
  en: {
    "nav.inicio": "Home", "nav.asociacion": "What is AECAME?", "nav.actividades": "Activities",
    "nav.catalogo": "Catalogue", "nav.mapa": "Map", "nav.socios": "Join us", "nav.contacto": "Contact",
    "nav.acceso": "Member login", "nav.panel": "My dashboard", "nav.admin": "Administration", "nav.salir": "Log out",
    "nav.menu": "Menu",
    "pie.privacidad": "Privacy", "pie.legal": "Legal notice", "pie.nombre": "Spanish Association for Experimental Mechanical Characterisation",

    "comun.cargando": "Loading…", "comun.guardar": "Save", "comun.cancelar": "Cancel", "comun.editar": "Edit",
    "comun.borrar": "Delete", "comun.nuevo": "New", "comun.enviar": "Send", "comun.buscar": "Search",
    "comun.ver": "View", "comun.volver": "Back", "comun.si": "Yes", "comun.no": "No", "comun.todos": "All",
    "comun.anterior": "Previous", "comun.siguiente": "Next", "comun.guardado": "Saved successfully.",
    "comun.error": "An error occurred", "comun.confirmarBorrar": "Are you sure you want to delete it? This cannot be undone.",
    "comun.demo": "Demo version: sample data; changes are only saved in this browser.", "comun.demoReiniciar": "Reset sample data",
    "auth.demoTitulo": "Test access", "auth.demoTexto": "In this demo version you can log in with:", "auth.demoUsuario": "User", "auth.demoEntrar": "Log in as test user",
    "comun.sinServidor": "This feature needs the data server, which is not connected yet in this demo version.",
    "comun.vacio": "No results.", "comun.leerMas": "Read more", "comun.pendiente": "Content to be written by the board.",

    "cat.titulo": "Testing equipment catalogue", "cat.buscarPh": "Search by manufacturer, model, standard, laboratory…",
    "cat.tipo": "Test type", "cat.todosTipos": "All types", "cat.comunidad": "Region",
    "cat.todasCom": "All regions", "cat.capMin": "Minimum capacity (kN)", "cat.servicio": "Offers external services",
    "cat.resultado": "item", "cat.resultados": "items", "cat.capacidad": "Capacity", "cat.laboratorio": "Laboratory", "cat.temperatura": "Temperature",
    "cat.normas": "Standards", "cat.anio": "Year", "cat.ficha": "Datasheet (PDF)", "cat.servicioSi": "Available for external services",
    "cat.contactar": "Contact the laboratory", "cat.equiposLab": "Equipment in this laboratory", "cat.verLab": "View laboratory",
    "cat.web": "Website", "cat.direccion": "Address", "cat.institucion": "Institution",
    "cat.mostrando": "{a}-{b} of {n} results", "cat.mostrandoUno": "1 result", "cat.para": "for",
    "cat.ordenar": "Sort by", "orden.destacados": "Featured", "orden.recientes": "Newest",
    "orden.capDesc": "Capacity: high to low", "orden.capAsc": "Capacity: low to high", "orden.fabricante": "Manufacturer: A-Z",
    "cat.filtros": "Filters", "cat.borrarFiltros": "Clear filters", "cat.fabricante": "Manufacturer", "cat.rangoCap": "Capacity",
    "cat.cualquiera": "Any", "cat.hasta": "Up to {x} kN", "cat.entre": "{x} to {y} kN", "cat.desde": "{x} kN & above",
    "cat.verMas": "See more", "cat.verMenos": "See less", "cat.vistaRejilla": "Grid view", "cat.vistaLista": "List view",
    "cat.visitaLab": "Visit the {x} laboratory", "cat.acercaDe": "About this equipment", "cat.otrosLab": "More equipment from this laboratory",
    "cat.similares": "Similar equipment in other laboratories", "cat.consultar": "Contact to book", "cat.ubicadoEn": "Located in",
    "cat.servicioNo": "Internal use: ask the laboratory about conditions", "cat.respuesta": "The person in charge will reply by email.",
    "cat.sinResultados": "No equipment matches your search.", "cat.prueba": "Try removing a filter or searching with different words.",
    "cat.buscarBoton": "Search the catalogue", "cat.imagenMuestra": "Sample image, not a photo of the actual equipment", "cat.servicioCorto": "External service",
    "cat.vistaMapa": "Map view", "cat.sinUbicacion": "{n} items without a location on the map", "cat.nEquipos": "{n} items", "cat.unEquipo": "1 item",
    "cat.verTodosLab": "See all in this laboratory", "cat.ultimos": "Latest equipment added",

    "nav.repositorios": "Data repositories", "panel.datos": "My data",
    "rep.titulo": "Test data repositories",
    "rep.intro": "Mechanical testing databases contributed by members. Search for a material to see which properties have been measured, browse each repository and download the full data. To contribute new results, download the template for the test, fill it in and upload it.",
    "rep.buscarMaterial": "Search material", "rep.buscarPh": "Search a material: S355, 6061, Ti-6Al-4V, PA6…", "rep.ensayo": "Test",
    "rep.todosEnsayos": "All tests", "rep.otroFormato": "Other format (download only)",
    "rep.unRepositorio": "1 repository", "rep.nRepositorios": "{n} repositories", "rep.unRegistro": "1 record", "rep.nRegistros": "{n} records", "rep.registros": "Records",
    "rep.sinResultados": "No repositories match your search.", "rep.vacio": "No repositories published yet. Be the first to contribute data!",
    "rep.materialesDisp": "Materials with data", "rep.disponibles": "Data available for “{x}”",
    "rep.sinDatosNum": "The repositories found have no numerical values for this material.",
    "rep.descargarResultados": "Download all the data in these results:", "rep.soloArchivo": "{n} repository(ies) in another format: download them from their page.",
    "rep.subir": "Upload data", "rep.loginSubir": "Log in as a member to upload data", "rep.pendienteSubir": "You will be able to upload data once the board approves your account.",
    "rep.plantillas": "Templates to contribute data",
    "rep.plantillasIntro": "Each test type has a template with fixed columns, so that data from different laboratories can be combined and compared.",
    "rep.paso1": "Download the template for the test (Excel or CSV).",
    "rep.paso2": "Fill in one row per specimen or result, without changing the column names. The example row and rows starting with # are ignored.",
    "rep.paso3": "Click “Upload data”, choose the test type and the file: the website checks it before publishing. To add results to one of your repositories, edit it and upload another file.",
    "rep.verColumnas": "Show columns", "rep.columna": "Column", "rep.descripcionCol": "Description", "rep.unidad": "Unit", "rep.tipoDato": "Type",
    "rep.obligatoria": "Required", "rep.numero": "number", "rep.texto": "text", "rep.plantilla": "Template",
    "rep.instr1": "Fill in one row per specimen or result. Do not change the column names in the header row.",
    "rep.instr2": "Rows starting with # (like the example) are ignored. Leave empty the columns you did not measure.",
    "rep.instr3": "Write numbers without units (decimal point or comma): each column has its own unit, given in the instructions.",
    "rep.instr4": "Upload it in the Repositories section of the AECAME website (Excel or CSV).",
    "rep.material": "Material", "rep.propiedad": "Property", "rep.n": "n", "rep.min": "Min.", "rep.media": "Mean", "rep.max": "Max.",
    "rep.temperatura": "Temperature", "rep.fuentes": "Repositories",
    "rep.tituloCampo": "Title", "rep.tituloEn": "Title in English (optional)", "rep.tipoDatos": "Data type", "rep.fichero": "Data file",
    "rep.ficheroAyuda": "Completed template in Excel (.xlsx, .ods) or CSV.",
    "rep.ficheroOtro": "Any format (ZIP, Excel, text curves…), max. 50 MB. Download only: it will not appear in the property summaries.",
    "rep.descargaPlantilla": "Download template:", "rep.queHacer": "What should be done with the new data?",
    "rep.anadir": "Add them to the existing data", "rep.sustituir": "Replace all the current data",
    "rep.materialesCampo": "Materials (separated by ;)", "rep.materialesPh": "e.g. S355J2; AA 6061-T6",
    "rep.licencia": "Licence", "rep.referencia": "Reference or DOI", "rep.referenciaPh": "Paper, report or DOI to cite the data",
    "rep.descripcionCampo": "Description", "rep.descripcionPh": "Origin of the data, specimens, equipment and test conditions…",
    "rep.hayErrores": "Please check the file: there are errors.", "rep.leidas": "File OK: {n} rows and {m} materials.", "rep.yMas": "… and {n} more rows.",
    "rep.sinCabecera": "The header row with the column names was not found.",
    "rep.colsDesconocidas": "Columns not in the template (ignored): {x}", "rep.faltanCols": "Required columns missing: {x}",
    "rep.noNumero": "Row {fila}, column {col}: “{v}” is not a number.", "rep.falta": "Row {fila}: required value “{col}” is missing.",
    "rep.sinFilas": "The file has no data rows.", "rep.formatoNoValido": "Unsupported format: use Excel (.xlsx, .ods) or CSV.",
    "rep.errorExcel": "The Excel reader could not be loaded. Check your connection or use CSV.", "rep.archivo": "downloadable file",
    "rep.autor": "Contributed by", "rep.publicado": "Published", "rep.actualizado": "Updated",
    "rep.resumen": "Summary by property", "rep.datos": "Data", "rep.primeras": "Showing the first {n} of {total} rows. Download the data to see them all.",
    "rep.descargarDatos": "Download the full data", "rep.descargarArchivo": "Download file",
    "rep.citar": "If you use these data, cite their source and respect the licence.", "rep.editarDatos": "Edit or add data",
    "lic.cc_by": "CC BY 4.0 (attribution)", "lic.cc_by_sa": "CC BY-SA 4.0 (attribution, share alike)", "lic.cc_by_nc": "CC BY-NC 4.0 (non-commercial)",
    "lic.cc0": "CC0 (public domain)", "lic.consultar": "Ask the author",

    "mapa.titulo": "Laboratory map", "mapa.equipos": "items",

    "contacto.titulo": "Contact", "contacto.nombre": "Full name", "contacto.email": "Email",
    "contacto.institucion": "Institution / company", "contacto.telefono": "Phone", "contacto.asunto": "Subject",
    "contacto.texto": "Message", "contacto.privacidad": "I have read and accept the privacy policy",
    "contacto.enviado": "Message sent. The recipient will reply by email.",
    "contacto.aviso": "Your message will reach the person in charge without their email being published on the website.",

    "auth.email": "Email", "auth.pass": "Password", "auth.pass2": "Repeat password",
    "auth.entrar": "Log in", "auth.olvido": "Forgot your password?", "auth.noCuenta": "Don't have an account yet?",
    "auth.registrate": "Sign up", "auth.yaCuenta": "Already have an account?", "auth.registro": "Member registration",
    "auth.nombre": "Full name", "auth.institucion": "Institution", "auth.cargo": "Position",
    "auth.crear": "Create account", "auth.registroInfo": "After signing up, the board will review your request. Once approved you will be able to publish your laboratory and its equipment.",
    "auth.recuperar": "Reset password", "auth.recuperarInfo": "We will email you a link to create a new password.",
    "auth.recuperarOk": "If the email is registered, you will receive a link in a few minutes.",
    "auth.errorLogin": "Incorrect email or password.", "auth.passCorta": "The password must be at least 8 characters long.",
    "auth.passDistinta": "The passwords do not match.",

    "panel.titulo": "My dashboard", "panel.perfil": "My profile", "panel.labs": "My laboratories", "panel.equipos": "My equipment",
    "panel.mensajes": "Messages", "panel.pendiente": "Your account is pending approval by the board. You will receive an email when you can publish your laboratory and its equipment.",
    "panel.cambiarPass": "Change password", "panel.passActual": "Current password", "panel.passNueva": "New password",
    "panel.borrarCuenta": "Delete my account", "panel.borrarCuentaConf": "Your account, laboratories and equipment will be deleted. Continue?",
    "panel.nuevoLab": "Add laboratory", "panel.nuevoEquipo": "Add equipment", "panel.sinLabs": "Add a laboratory first.",
    "panel.ubicacion": "Location (click on the map)", "panel.descripcion": "Description", "panel.descripcionEn": "Description in English (optional)",
    "panel.nombreLab": "Laboratory name", "panel.acronimo": "Laboratory acronym", "panel.acronimoPh": "e.g. LEM", "panel.departamento": "Department / group", "panel.ciudad": "City",
    "panel.fabricante": "Manufacturer", "panel.modelo": "Model", "panel.capKn": "Capacity (kN)", "panel.capTexto": "Capacity (other units, e.g. 450 J, HV)",
    "panel.tempMin": "Minimum temperature (°C)", "panel.tempMax": "Maximum temperature (°C)", "panel.normasPh": "e.g. ISO 6892-1, ASTM E8",
    "panel.foto": "Photo (JPG/PNG/WebP, max. 5 MB)", "panel.fichaPdf": "Datasheet (PDF, max. 10 MB)", "panel.oculta": "Hidden by moderation",
    "panel.sinMensajes": "You have no messages.", "panel.marcarLeido": "Mark as read", "panel.responder": "Reply",
    "panel.nuevo": "New", "panel.de": "From",

    "admin.titulo": "Administration", "admin.usuarios": "Users", "admin.equipos": "Equipment", "admin.noticias": "News and events",
    "admin.mensajes": "Messages to the association", "admin.estadisticas": "Statistics", "admin.exportar": "Export",
    "admin.aprobar": "Approve", "admin.aprobado": "approved", "admin.revocar": "Revoke", "admin.hacerAdmin": "Make admin", "admin.quitarAdmin": "Remove admin",
    "admin.pendientes": "Pending approval", "admin.ocultar": "Hide", "admin.mostrar": "Show",
    "admin.exportEquipos": "Download equipment catalogue (CSV/Excel)", "admin.exportUsuarios": "Download member list (CSV/Excel)",
    "admin.porTipo": "Equipment by test type", "admin.porComunidad": "Laboratories by region",
    "admin.noAutorizado": "This page is for administrators only.", "admin.publicada": "Published", "admin.fecha": "Date",
    "admin.titular": "Title", "admin.resumen": "Summary", "admin.cuerpo": "Text", "admin.lugar": "Venue", "admin.enlace": "Link",
    "admin.imagen": "Image", "admin.tituloEn": "Title (English)", "admin.resumenEn": "Summary (English)", "admin.cuerpoEn": "Text (English)",
    "admin.noticia": "News", "admin.evento": "Event",

    "act.proximos": "Upcoming events", "act.noticias": "News", "act.titulo": "Activities",

    "tipo.universal": "Universal testing machine", "tipo.traccion": "Tensile", "tipo.compresion": "Compression",
    "tipo.flexion": "Bending", "tipo.fatiga": "Fatigue", "tipo.fractura": "Fracture mechanics", "tipo.impacto": "Impact (Charpy/Izod/drop weight)",
    "tipo.dureza": "Hardness", "tipo.fluencia": "Creep", "tipo.torsion": "Torsion", "tipo.biaxial": "Biaxial / multiaxial testing",
    "tipo.alta_velocidad": "High strain rate (Hopkinson bar)", "tipo.dma": "Dynamic mechanical analysis (DMA)", "tipo.tribologia": "Tribology / wear",
    "tipo.nanoindentacion": "Nanoindentation", "tipo.dic": "Digital image correlation (DIC)", "tipo.extensometria": "Extensometry",
    "tipo.emision_acustica": "Acoustic emission", "tipo.termografia": "Thermography", "tipo.ultrasonidos": "Ultrasonics",
    "tipo.climatica": "Environmental / climatic chamber", "tipo.otro": "Other",

    "ccaa.andalucia": "Andalusia", "ccaa.aragon": "Aragon", "ccaa.asturias": "Asturias", "ccaa.baleares": "Balearic Islands",
    "ccaa.canarias": "Canary Islands", "ccaa.cantabria": "Cantabria", "ccaa.castilla_la_mancha": "Castile-La Mancha",
    "ccaa.castilla_y_leon": "Castile and León", "ccaa.cataluna": "Catalonia", "ccaa.ceuta": "Ceuta", "ccaa.extremadura": "Extremadura",
    "ccaa.galicia": "Galicia", "ccaa.la_rioja": "La Rioja", "ccaa.madrid": "Madrid", "ccaa.melilla": "Melilla",
    "ccaa.murcia": "Murcia", "ccaa.navarra": "Navarre", "ccaa.pais_vasco": "Basque Country", "ccaa.valencia": "Valencia",
  },
};

const TIPOS = ["universal", "traccion", "compresion", "flexion", "fatiga", "fractura", "impacto", "dureza", "fluencia",
  "torsion", "biaxial", "alta_velocidad", "dma", "tribologia", "nanoindentacion", "dic", "extensometria",
  "emision_acustica", "termografia", "ultrasonidos", "climatica", "otro"];
const COMUNIDADES = ["andalucia", "aragon", "asturias", "baleares", "canarias", "cantabria", "castilla_la_mancha",
  "castilla_y_leon", "cataluna", "ceuta", "extremadura", "galicia", "la_rioja", "madrid", "melilla", "murcia",
  "navarra", "pais_vasco", "valencia"];

function idioma() {
  const guardado = localStorage.getItem("aecame_idioma");
  if (guardado === "es" || guardado === "en") return guardado;
  return (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
}

// t("cat.hasta", {x: 10}) sustituye {x} en el texto.
function t(clave, vars) {
  let s = TEXTOS[idioma()][clave] ?? TEXTOS.es[clave] ?? clave;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}

// Campo bilingüe de un registro: usa campo_en en inglés si existe.
function tc(registro, campo) {
  if (idioma() === "en" && registro[campo + "_en"]) return registro[campo + "_en"];
  return registro[campo] || "";
}

function aplicarTextos(raiz = document) {
  document.documentElement.lang = idioma();
  raiz.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  raiz.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  raiz.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); });
}

function cambiarIdioma(nuevo) {
  localStorage.setItem("aecame_idioma", nuevo);
  location.reload();
}

function opcionesSelect(select, valores, prefijo, textoTodos) {
  if (textoTodos !== undefined) select.add(new Option(textoTodos, ""));
  valores
    .map((v) => [v, t(prefijo + v)])
    .sort((a, b) => (a[0] === "otro") - (b[0] === "otro") || a[1].localeCompare(b[1], idioma()))
    .forEach(([v, txt]) => select.add(new Option(txt, v)));
}
