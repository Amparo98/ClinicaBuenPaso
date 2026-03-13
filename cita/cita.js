/**
 * ==================== SISTEMA DE SOLICITUD DE CITA ====================
 * Recibe datos del doctor, clínica y usuario por parámetros de URL.
 */

// ─── Datos de servicios ───────────────────────────────────────────────────────

const SERVICIOS_BASE = {
    enfermeria: [
        { icon: '💉', text: 'Curas y tratamiento de heridas',   desc: 'Tratamiento profesional de heridas, úlceras y lesiones cutáneas' },
        { icon: '✂️', text: 'Retirada de puntos',               desc: 'Retirada segura y profesional de suturas tras intervenciones' },
        { icon: '🩺', text: 'Control de tensión arterial',       desc: 'Medición y seguimiento de la presión arterial' },
        { icon: '🔬', text: 'Control de glucosa',                desc: 'Monitorización de niveles de glucosa en sangre' },
        { icon: '💊', text: 'Inyectables',                       desc: 'Administración de medicación intramuscular y subcutánea' },
        { icon: '💉', text: 'Vacunación',                        desc: 'Administración de vacunas según calendario oficial' },
        { icon: '🧪', text: 'Test diagnósticos',                 desc: 'Pruebas diagnósticas rápidas: COVID-19, gripe, etc' },
        { icon: '🏥', text: 'Colocación de sondas',              desc: 'Sondaje vesical y nasogástrico con técnica aséptica' },
        { icon: '🏠', text: 'Atención domiciliaria',             desc: 'Cuidados de enfermería en el domicilio del paciente' },
        { icon: '📋', text: 'Seguimiento de pacientes crónicos', desc: 'Control y seguimiento de patologías crónicas' },
        { icon: '📚', text: 'Educación sanitaria',               desc: 'Formación y asesoramiento en salud y prevención' },
    ],
    podologia: [
        { icon: '✨', text: 'Quiropodia',                            desc: 'Corte y fresado profesional de uñas' },
        { icon: '🦶', text: 'Eliminación de durezas y callosidades', desc: 'Tratamiento de hiperqueratosis y callos' },
        { icon: '💅', text: 'Tratamiento de uñas encarnadas',        desc: 'Solución definitiva para uñas incarnatas' },
        { icon: '👟', text: 'Estudio de la pisada',                  desc: 'Análisis biomecánico completo de la marcha' },
        { icon: '🩹', text: 'Tratamiento del pie diabético',         desc: 'Cuidado especializado y prevención de úlceras' },
        { icon: '🔧', text: 'Ortesis de silicona',                   desc: 'Fabricación de ortesis personalizadas' },
        { icon: '⚡', text: 'Papilomas (verrugas plantares)',         desc: 'Tratamiento de verrugas plantares' },
        { icon: '💎', text: 'Reconstrucción ungueal',                desc: 'Reconstrucción estética de uñas' },
        { icon: '👴', text: 'Podología geriátrica',                  desc: 'Atención especializada para personas mayores' },
        { icon: '👶', text: 'Podología infantil',                    desc: 'Evaluación y tratamiento del pie infantil' },
    ],
};

// 'podologia-enfermeria' se construye dinámicamente — un único lugar para actualizar
const serviciosData = {
    ...SERVICIOS_BASE,
    'podologia-enfermeria': [
        ...SERVICIOS_BASE.podologia,
        ...SERVICIOS_BASE.enfermeria,
    ],
};

// ─── Especialistas ────────────────────────────────────────────────────────────

const ESPECIALISTAS_CITA = {
    podologia: [
        { id: 1, name: 'Dr. Ángel Punzón Sánchez', specialty: 'Podología', experience: '8 años', patients: '100+',  bio: 'Nuestro profesional cuenta con 8 años de experiencia en atención sanitaria, además de su formación en gestión y dirección de centros sanitarios. Es el encargado de la coordinación y organización de la clínica.', image: '../images/Angel.png' },
        { id: 2, name: 'Dra. Esperanza Delgado Ruiz',   specialty: 'Podología', experience: '5 años', patients: '700+',  bio: 'Enfermera y Podóloga con 5 años de experiencia, especializada en la atención y seguimiento en pacientes crónicos complejos. Además, destaca en programas de educación sanitaria y prevención de complicaciones.', image: '../images/Esperanza.png' },
        { id: 3, name: 'Dra. Lucía González Moraleda', specialty: 'Podología + Enfermería', experience: '5 años', patients: '90+', bio: 'Enfermera, Podóloga y Fisioterapeuta con 5 años de experiencia en el ámbito sanitario. Especializada en el tratamiento de pie diabético y en la rehabilitación y mejora de pacientes con patologías crónicas y problemas en la movilidad.', image: '../images/LuciaG.png' },

    ],
    enfermeria: [
        { id: 4, name: 'Dra. Esperanza Delgado Ruiz',   specialty: 'Enfermería', experience: '5 años', patients: '700+',  bio: 'Enfermera y Podóloga con 5 años de experiencia, especializada en la atención y seguimiento en pacientes crónicos complejos. Además, destaca en programas de educación sanitaria y prevención de complicaciones.', image: '../images/Esperanza.png' },
        { id: 5, name: 'Dra. Lucia de todos los santos Gallardo Fernández', specialty: 'Enfermería', experience: '10 años', patients: '100+', bio: 'Cuenta con 10 años de experiencia en apoyo psicológico y manejo del estrés, ansiedad y adaptación del paciente a enfermedades crónicas, contribuyendo así al bienestar integral de los pacientes.', image: '../images/LuciaT.png' },
        { id: 6, name: 'Dra. María Sarabia Ruiz', specialty: 'Enfermería', experience: '5 años', patients: '90+',  bio: 'Especialista en Nutrición Humana y Dietética con 5 años de experiencia en asesoramiento nutricional y hábitos saludables. Además, cuenta con 5 años de experiencia en el ámbito de la enfermería contribuyendo al bienestar integral de los pacientes.', image: '../images/Maria.png' },
        { id: 7, name: 'Dr. Ángel Punzón Sánchez', specialty: 'Enfermería', experience: '8 años', patients: '100+',  bio: 'Nuestro profesional cuenta con 8 años de experiencia en atención sanitaria, además de su formación en gestión y dirección de centros sanitarios. Es el encargado de la coordinación y organización de la clínica.', image: '../images/Angel.png' },
        { id: 8, name: 'Dra. Lucía González Moraleda', specialty: 'Podología + Enfermería', experience: '5 años', patients: '90+', bio: 'Enfermera, Podóloga y Fisioterapeuta con 5 años de experiencia en el ámbito sanitario. Especializada en el tratamiento de pie diabético y en la rehabilitación y mejora de pacientes con patologías crónicas y problemas en la movilidad.', image: '../images/LuciaG.png' },

    ],
    'podologia-enfermeria': [
        { id: 9, name: 'Dr. Ángel Punzón Sánchez', specialty: 'Podología + Enfermería', experience: '8 años', patients: '100+',  bio: 'Nuestro profesional cuenta con 8 años de experiencia en atención sanitaria, además de su formación en gestión y dirección de centros sanitarios. Es el encargado de la coordinación y organización de la clínica.', image: '../images/Angel.png' },
        { id: 10, name: 'Dra. Esperanza Delgado Ruiz',   specialty: 'Podología + Enfermería', experience: '5 años', patients: '700+',  bio: 'Enfermera y Podóloga con 5 años de experiencia, especializada en la atención y seguimiento en pacientes crónicos complejos. Además, destaca en programas de educación sanitaria y prevención de complicaciones.', image: '../images/Esperanza.png' },
        { id: 11, name: 'Dra. Lucía González Moraleda', specialty: 'Podología + Enfermería', experience: '5 años', patients: '90+', bio: 'Enfermera, Podóloga y Fisioterapeuta con 5 años de experiencia en el ámbito sanitario. Especializada en el tratamiento de pie diabético y en la rehabilitación y mejora de pacientes con patologías crónicas y problemas en la movilidad.', image: '../images/LuciaG.png' },
    ],
};

// ─── Estado ───────────────────────────────────────────────────────────────────

const citaState = {
    servicio:              null,
    servicioEspecifico:    null,
    especialista:          null,
    foto:                  null,
    profesionalPrecargado: null,
    clinicaPrecargada:     null,
    esConsultaGeneral:     false,
};

// ─── Utilidades ───────────────────────────────────────────────────────────────

const getVal      = id => document.getElementById(id)?.value.trim() ?? '';
const validarEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validarTel   = tel   => /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/.test(tel);

function safeParseJSON(key, fallback = []) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

// ─── Auth UI ──────────────────────────────────────────────────────────────────

function updateUIBasedOnAuth() {
    const isLoggedIn  = window.authManager?.isLoggedIn() ?? false;
    const user        = isLoggedIn ? window.authManager.getCurrentUser() : null;

    const loginBtn    = document.getElementById('loginBtn');
    const logoutBtn   = document.getElementById('logoutBtn');
    const userWelcome = document.getElementById('userWelcome');
    const navServicios = document.getElementById('navServicios');
    const navEquipo    = document.getElementById('navEquipo');

    if (loginBtn)  loginBtn.style.display  = isLoggedIn ? 'none'         : 'inline-block';
    if (logoutBtn) logoutBtn.style.display = isLoggedIn ? 'inline-block' : 'none';

    if (userWelcome) {
        userWelcome.style.display = isLoggedIn ? 'inline-block' : 'none';
        if (isLoggedIn) userWelcome.textContent = `Bienvenido, ${user.name}`;
    }

    const navDisplay = isLoggedIn ? 'list-item' : 'none';
    if (navServicios) navServicios.style.display = navDisplay;
    if (navEquipo)    navEquipo.style.display    = navDisplay;
}

// ─── Inicialización ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    inicializarCita();
    updateUIBasedOnAuth();
        document.getElementById('logoutBtn')?.addEventListener('click', _handleLogout);
    });

    // Y al final del archivo, la función corregida:
function _handleLogout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        window.authManager.logout();
        window.location.href = '../index.html';
    }
}

function inicializarCita() {
    const params = _obtenerParametrosURL();
    console.log('📋 Parámetros obtenidos:', params);

    if (params.profesional && params.clinica && params.especialidad) {
        _rellenarDatosAutomaticos(params);
    } else if (params.esConsultaGeneral === 'true') {
        _rellenarDatosConsultaGeneral(params);
    }

    _setupRadiosServicio();
    _setupFoto();
    _setupFormulario();
    _setupModal();
    _setupBtnVolver();
    _setFechaMinima();

    console.log('✅ Sistema de cita inicializado');
}

// ─── Setup de secciones ───────────────────────────────────────────────────────

function _setupRadiosServicio() {
    document.querySelectorAll('input[name="servicio"]').forEach(radio => {
        radio.addEventListener('change', e => {
            citaState.servicio           = e.target.value;
            citaState.servicioEspecifico = null;
            const selectEsp = document.getElementById('servicioEspecificoSelect');
            if (selectEsp) selectEsp.value = '';
            cargarServiciosEspecificos(e.target.value);
            cargarEspecialistasCita(e.target.value);
        });
    });
}

function _setupFoto() {
    const fotoInput = document.getElementById('foto');
    const fotoLabel = document.querySelector('.foto-label');
    const btnQuitar = document.getElementById('btnQuitarFoto');

    if (!fotoInput) return;

    fotoInput.addEventListener('change', e => _manejarFoto(e.target.files[0]));

    if (fotoLabel) {
        fotoLabel.addEventListener('dragover', e => {
            e.preventDefault();
            fotoLabel.style.borderColor = 'var(--primary-blue)';
        });
        fotoLabel.addEventListener('dragleave', () => {
            fotoLabel.style.borderColor = '';
        });
        fotoLabel.addEventListener('drop', e => {
            e.preventDefault();
            if (e.dataTransfer.files.length) _manejarFoto(e.dataTransfer.files[0]);
        });
    }

    btnQuitar?.addEventListener('click', e => {
        e.preventDefault();
        if (fotoInput) fotoInput.value = '';
        const preview = document.getElementById('fotoPreview');
        if (preview) preview.style.display = 'none';
        citaState.foto = null;
    });
}

function _setupFormulario() {
    const form = document.getElementById('formSolicitudCita');
    if (form) form.addEventListener('submit', e => _enviarSolicitud(e));
}

function _setupModal() {
    document.getElementById('modalFichaOverlay')?.addEventListener('click',  () => cerrarModalFicha());
    document.getElementById('btnCerrarFicha')?.addEventListener('click',     () => cerrarModalFicha());
    document.getElementById('btnCerrarModalFicha')?.addEventListener('click',() => cerrarModalFicha());

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && document.getElementById('modalFicha')?.style.display === 'block') {
            cerrarModalFicha();
        }
    });
}

function _setupBtnVolver() {
    document.getElementById('btnVolver')?.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
}

function _setFechaMinima() {
    const fechaInput = document.getElementById('fecha');
    if (fechaInput) {
        fechaInput.setAttribute('min', new Date().toISOString().split('T')[0]);
    }
}

// ─── Parámetros URL ───────────────────────────────────────────────────────────

function _obtenerParametrosURL() {
    const p = new URLSearchParams(window.location.search);
    return {
        profesional:       p.get('profesional'),
        clinica:           p.get('clinica'),
        especialidad:      p.get('especialidad'),
        nombre:            p.get('nombre'),
        email:             p.get('email'),
        telefono:          p.get('telefono'),
        esConsultaGeneral: p.get('esConsultaGeneral'),
    };
}

// ─── Precarga de datos ────────────────────────────────────────────────────────

function _rellenarCamposUsuario(params) {
    const set = (id, val) => { const el = document.getElementById(id); if (el && val) el.value = val; };
    set('nombre',   params.nombre);
    set('email',    params.email);
    set('telefono', params.telefono);
}

function _rellenarDatosAutomaticos(params) {
    _rellenarCamposUsuario(params);

    const radio = document.querySelector(`input[name="servicio"][value="${params.especialidad}"]`);
    if (radio) {
        radio.checked      = true;
        citaState.servicio = params.especialidad;
        document.querySelectorAll('input[name="servicio"]').forEach(r => r.disabled = true);
        cargarServiciosEspecificos(params.especialidad);
        cargarEspecialistasCita(params.especialidad);
        _seleccionarEspecialistaPorNombre(params.profesional, params.especialidad);
    }

    citaState.profesionalPrecargado = params.profesional;
    citaState.clinicaPrecargada     = params.clinica;

    _insertarBannerInfo(`
        <p style="margin:8px 0"><strong>👨‍⚕️ Profesional:</strong> ${params.profesional}</p>
        <p style="margin:8px 0"><strong>🏥 Clínica:</strong> ${params.clinica}</p>
    `);

    console.log(`📋 Precargado — ${params.profesional} | ${params.clinica}`);
}

function _rellenarDatosConsultaGeneral(params) {
    _rellenarCamposUsuario(params);
    citaState.esConsultaGeneral = true;
    _insertarBannerInfo(`
        <p style="margin:8px 0"><strong>💙 Consulta General</strong></p>
        <p style="margin:8px 0">Selecciona el servicio y profesional que necesitas</p>
    `);
}

// ─── Especialistas ────────────────────────────────────────────────────────────

function cargarEspecialistasCita(servicio) {
    const lista = document.getElementById('especialistasList');
    if (!lista) return;

    const especialistas = ESPECIALISTAS_CITA[servicio] || [];

    lista.innerHTML = especialistas.map((esp, index) => `
        <label class="especialista-item">
            <input type="radio" name="especialista" value="${esp.id}"
                   onchange="citaState.especialista = ${index}; citaState.servicio = '${servicio}';">
            <div class="especialista-avatar">${esp.id <= 2 ? '👨‍⚕️' : '👩‍⚕️'}</div>
            <div class="especialista-info-txt">
                <p class="especialista-nombre">${esp.name}</p>
                <p class="especialista-especialidad">${esp.specialty} · ${esp.experience}</p>
            </div>
            <button type="button" class="btn-ver-ficha-mini"
                    onclick="abrirModalFicha(${index}, '${servicio}'); return false;">
                👁️ Ver
            </button>
        </label>
    `).join('');
}

function _seleccionarEspecialistaPorNombre(nombreBuscado, servicio) {
    const especialistas = ESPECIALISTAS_CITA[servicio] || [];
    const index = especialistas.findIndex(
        e => e.name.toLowerCase() === nombreBuscado.toLowerCase()
    );

    if (index === -1) {
        console.warn(`⚠️ Especialista no encontrado: ${nombreBuscado}`);
        return;
    }

    const radio = document.querySelector(`input[name="especialista"][value="${especialistas[index].id}"]`);
    if (radio) {
        radio.checked          = true;
        citaState.especialista = index;
    }

    document.querySelectorAll('input[name="especialista"]').forEach(r => r.disabled = true);
    console.log(`✅ Especialista seleccionado: ${nombreBuscado}`);
}

// ─── Servicios específicos ────────────────────────────────────────────────────

function cargarServiciosEspecificos(categoria) {
    const select  = document.getElementById('servicioEspecificoSelect');
    const section = document.getElementById('paso-servicio-especifico');

    if (!select || !section) return;

    const servicios = serviciosData[categoria] || [];

    if (!servicios.length) {
        section.style.display = 'none';
        return;
    }

    section.style.display = 'block';
    select.innerHTML = '<option value="">Selecciona una especialidad...</option>';

    servicios.forEach(s => {
        const opt = document.createElement('option');
        opt.value        = s.text;
        opt.textContent  = `${s.icon} ${s.text}`;
        opt.dataset.desc = s.desc;
        select.appendChild(opt);
    });

    select.onchange = e => { citaState.servicioEspecifico = e.target.value; };
}

// ─── Modal ficha especialista ─────────────────────────────────────────────────

function abrirModalFicha(index, servicio) {
    const esp   = ESPECIALISTAS_CITA[servicio]?.[index];
    const modal = document.getElementById('modalFicha');
    if (!esp || !modal) return;

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('fichaNameFull',         esp.name);
    set('fichaEspecialidadFull', esp.specialty);
    set('fichaExpFull',          esp.experience);
    set('fichaPatientsFull',     esp.patients);
    set('fichaBioFull',          esp.bio);

    const fichaImagen = document.getElementById('fichaImagen');
    if (fichaImagen) {
        fichaImagen.src = esp.image || '../images/Angel.png';
        fichaImagen.alt = `Foto de ${esp.name}`;
    }

    modal.style.display      = 'block';
    document.body.style.overflow = 'hidden';
}

function cerrarModalFicha() {
    const modal = document.getElementById('modalFicha');
    if (modal) modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ─── Foto ─────────────────────────────────────────────────────────────────────

function _manejarFoto(file) {
    if (!file) return;

    if (!file.type.startsWith('image/')) { alert('Por favor selecciona una imagen'); return; }
    if (file.size > 5 * 1024 * 1024)    { alert('La imagen debe ser menor a 5MB');   return; }

    const reader  = new FileReader();
    reader.onload = e => {
        citaState.foto = e.target.result;
        const img     = document.getElementById('fotoImg');
        const preview = document.getElementById('fotoPreview');
        if (img)     img.src            = e.target.result;
        if (preview) preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
}

// ─── Envío ────────────────────────────────────────────────────────────────────

function _enviarSolicitud(e) {
    e.preventDefault();

    const servicio    = document.querySelector('input[name="servicio"]:checked');
    const especialista = document.querySelector('input[name="especialista"]:checked');
    const nombre      = getVal('nombre');
    const telefono    = getVal('telefono');
    const email       = getVal('email');
    const fecha       = getVal('fecha');
    const consulta    = getVal('consulta');

    if (!servicio)     { alert('Por favor selecciona un servicio');             return; }
    if (!especialista) { alert('Por favor selecciona un especialista');         return; }

    const serviciosActivos = serviciosData[servicio.value] || [];
    if (serviciosActivos.length && !getVal('servicioEspecificoSelect')) {
        alert('Por favor selecciona una especialidad específica');
        return;
    }

    if (!nombre || !telefono || !email || !fecha || !consulta) {
        alert('Por favor completa todos los campos requeridos');
        return;
    }
    if (!validarEmail(email))  { alert('Por favor introduce un email válido');    return; }
    if (!validarTel(telefono)) { alert('Por favor introduce un teléfono válido'); return; }

    const especialistasArr = ESPECIALISTAS_CITA[servicio.value] || [];
    const indexEsp         = especialistasArr.findIndex(esp => esp.id == especialista.value);

    if (indexEsp === -1) {
        alert('Especialista no encontrado. Por favor selecciona uno válido.');
        return;
    }

    const datosEsp = especialistasArr[indexEsp];

    const solicitud = {
        id:                     'CTA-' + Date.now(),
        nombre,
        telefono,
        email,
        fecha,
        servicio:               servicio.value,
        especialidadEspecifica: citaState.servicioEspecifico || 'No especificada',
        especialista:           datosEsp.name,
        profesional_precargado: citaState.profesionalPrecargado || datosEsp.name,
        clinica:                citaState.clinicaPrecargada || 'Clínica Bienestar',
        consulta,
        foto:                   citaState.foto ? 'Sí' : 'No',
        fecha_solicitud:        new Date().toLocaleString('es-ES'),
        estado:                 'Pendiente',
    };

    const citas = safeParseJSON('solicitudes_citas', []);
    citas.push(solicitud);

    try {
        localStorage.setItem('solicitudes_citas', JSON.stringify(citas));
    } catch (err) {
        console.error('No se pudo guardar la cita:', err);
    }

    console.log('✅ Solicitud enviada:', solicitud);
    _mostrarExito(solicitud);
}

// ─── Pantalla de éxito ────────────────────────────────────────────────────────

function _mostrarExito(solicitud) {
    const form    = document.getElementById('formSolicitudCita');
    const success = document.getElementById('successContainer');
    if (form)    form.style.display    = 'none';
    if (success) success.style.display = 'block';

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('numeroSolicitud',     solicitud.id);
    set('especialistaConfirm', solicitud.profesional_precargado);
    set('fechaConfirm',        new Date(solicitud.fecha).toLocaleDateString('es-ES'));

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── Banner informativo ───────────────────────────────────────────────────────

function _insertarBannerInfo(html) {
    const header = document.querySelector('.cita-header');
    if (!header) return;

    header.querySelector('.info-precargada')?.remove();

    const div = document.createElement('div');
    div.className     = 'info-precargada';
    div.style.cssText = `
        background: linear-gradient(135deg, rgba(14,116,144,0.1), rgba(223,245,225,0.1));
        padding: 15px 20px; border-radius: 10px; margin-bottom: 20px;
        border-left: 4px solid var(--primary-blue); font-size: 0.95rem;
    `;
    div.innerHTML = html;
    header.appendChild(div);
}