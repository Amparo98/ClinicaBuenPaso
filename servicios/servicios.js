// ==================== DATOS DE SERVICIOS ====================

const serviciosData = {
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

let currentCategory = 'enfermeria';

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

// ─── Renderizado de servicios ─────────────────────────────────────────────────

function renderServices(category) {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    const services = serviciosData[category] ?? [];
    grid.innerHTML  = '';

    services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <div class="service-card-icon">${service.icon}</div>
            <h3>${service.text}</h3>
            <p>${service.desc}</p>
        `;
        grid.appendChild(card);
    });
}

function changeCategory(category) {
    if (currentCategory === category) return;
    currentCategory = category;

    document.querySelectorAll('.category-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelector(`[data-category="${category}"]`)?.classList.add('active');

    renderServices(category);
}

// ─── Redirección a cita ───────────────────────────────────────────────────────

function irAConsultaConDatos() {
    if (!window.authManager?.isLoggedIn()) {
        alert('Debes iniciar sesión para consultar');
        return;
    }
    const user   = window.authManager.getCurrentUser();
    const params = new URLSearchParams({
        nombre:            user.name    ?? '',
        email:             user.email   ?? '',
        telefono:          user.phone   ?? '',
        esConsultaGeneral: 'true',
    });
    window.location.href = `../cita/cita.html?${params.toString()}`;
}

function _handleLogout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        window.authManager.logout();
        window.location.href = '../index/index.html';
    }
}

// ─── Inicialización ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {
    updateUIBasedOnAuth();

    if (!window.authManager?.isLoggedIn()) {
        alert('Debes iniciar sesión para acceder a esta página');
        window.location.href = '../index/index.html';
        return;
    }

    renderServices('enfermeria');

    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', function () {
            changeCategory(this.getAttribute('data-category'));
        });
    });

    // ─── Modal de cita ────────────────────────────────────────────

    const ctaButton      = document.getElementById('ctaButton');
    const modal          = document.getElementById('appointmentModal');
    const closeModal     = document.getElementById('closeModal');
    const appointmentForm = document.getElementById('appointmentForm');
    const fechaInput     = document.getElementById('fecha');

    ctaButton?.addEventListener('click', () => {
        if (!modal) return;
        modal.style.display      = 'block';
        document.body.style.overflow = 'hidden';
        const user = window.authManager.getCurrentUser();
        if (user) {
            const nombreEl = document.getElementById('nombre');
            const emailEl  = document.getElementById('email');
            if (nombreEl) nombreEl.value = user.name  ?? '';
            if (emailEl)  emailEl.value  = user.email ?? '';
        }
    });

    closeModal?.addEventListener('click', () => {
        if (modal) modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', e => {
        if (e.target === modal) {
            modal.style.display      = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal?.style.display === 'block') {
            modal.style.display      = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    if (fechaInput) {
        fechaInput.setAttribute('min', new Date().toISOString().split('T')[0]);
    }

    appointmentForm?.addEventListener('submit', function (e) {
        e.preventDefault();

        const get = id => document.getElementById(id)?.value.trim() ?? '';

        const formData = {
            nombre:   get('nombre'),
            email:    get('email'),
            telefono: get('telefono'),
            servicio: get('servicio'),
            mensaje:  get('mensaje'),
        };

        if (!formData.nombre || !formData.email || !formData.telefono || !formData.servicio) {
            alert('Por favor, completa todos los campos obligatorios');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            alert('Por favor, introduce un email válido');
            return;
        }

        if (!/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/.test(formData.telefono)) {
            alert('Por favor, introduce un teléfono válido');
            return;
        }

        console.log('✅ Solicitud de cita:', formData);
        alert('¡Solicitud enviada con éxito! Nos pondremos en contacto contigo pronto.');
        appointmentForm.reset();
        if (modal) modal.style.display = 'none';
        document.body.style.overflow = 'auto';

    });
    document.getElementById('logoutBtn')?.addEventListener('click', _handleLogout);


    console.log('✅ Página de Servicios cargada correctamente');
});