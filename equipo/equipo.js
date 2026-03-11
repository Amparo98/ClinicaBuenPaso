// ─── Función global: redirigir a cita ────────────────────────────────────────
const profesionalesData = {
    1: {
        nombre: "Dr. Ángel Punzón Sánchez",
        titulo: "DOBLE GRADO EN ENFERMERÍA Y PODOLOGÍA",
        especialidad: "Podología + Enfermería",
        icon: "👨‍⚕️",
        experiencia: "DOBLE GRADO EN ENFERMERÍA Y PODOLOGÍA",
        formacion1: "Máster en Gestión y Dirección de Centros Sanitarios",
        formacion2: null,
        clinica: "Clínica Buen Paso"
    },
    2: {
        nombre: "Dra. Esperanza Delgado Ruiz",
        titulo: "DOBLE GRADO EN ENFERMERÍA Y PODOLOGÍA",
        especialidad: "Podología + Enfermería",
        icon: "👩‍⚕️",
        experiencia: "DOBLE GRADO EN ENFERMERÍA Y PODOLOGÍA",
        formacion1: "Máster en Atención al Paciente Crónico y Educación para la Salud",
        formacion2: null,
        clinica: "Clínica Buen Paso"
    },
    3: {
        nombre: "Dra. Lucía González Moraleda",
        titulo: "DOBLE GRADO EN ENFERMERÍA Y PODOLOGÍA",
        especialidad: "Podología + Enfermería",
        icon: "👩‍⚕️",
        experiencia: "DOBLE GRADO EN ENFERMERÍA Y PODOLOGÍA",
        formacion1: "Grado en Fisioterapia",
        formacion2: "Máster en Podología Deportiva y Rehabilitación",
        clinica: "Clínica Buen Paso"
    },
    4: {
        nombre: "Dra. Lucia de todos los santos Gallardo Fernández",
        titulo: "GRADO EN ENFERMERÍA",
        especialidad: "Enfermería + Psicología",
        icon: "👩‍⚕️",
        experiencia: "GRADO EN ENFERMERÍA",
        formacion1: "Grado en Psicología",
        formacion2: "Máster en Psicología General Sanitaria",
        clinica: "Clínica Bienestar"
    },
    5: {
        nombre: "Dra. María Sarabia Ruiz",
        titulo: "GRADO EN ENFERMERÍA",
        especialidad: "Enfermería + Nutrición",
        icon: "👩‍⚕️",      
        experiencia: "GRADO EN ENFERMERÍA",
        formacion1: "Técnico Superior en Nutrición Humana y Dietética",
        formacion2: null,
        clinica: "Clínica Bienestar"
    }
};

let profesionalSeleccionado = null;

/**
 * Redirige a cita.html con los datos del profesional y del usuario logueado.
 * @param {string} profesional
 * @param {string} clinica
 * @param {string} especialidad
 */
function irAFormularioCita(profesional, clinica, especialidad) {
    if (!window.authManager?.isLoggedIn()) {
        alert('Debes iniciar sesión para pedir cita');
        return;
    }
    const user   = window.authManager.getCurrentUser();
    const params = new URLSearchParams({
        profesional:  profesional  ?? '',
        clinica:      clinica      ?? '',
        especialidad: especialidad ?? '',
        nombre:       user.name    ?? '',
        email:        user.email   ?? '',
        telefono:     user.phone   ?? '',
    });
    window.location.href = `../cita/cita.html?${params.toString()}`;
}

// ========== FUNCIONES VER FICHA ==========
function verFicha(memberId) {
    const profesional = profesionalesData[memberId];
    const modal       = document.getElementById('fichaModal');

    if (!profesional || !modal) return;

    const set = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val ?? '';   // ← null/undefined → cadena vacía
    };

    set('fichaPhotoIcon',         profesional.icon);
    set('fichaNombre',            profesional.nombre);
    set('fichaTitulo',            profesional.titulo);
    set('fichaEspecialidad',      profesional.especialidad);
    set('fichaExperienciaTitulo', profesional.experiencia);
    set('fichaFormacion1',        profesional.formacion1);
    set('fichaFormacion2',        profesional.formacion2);  // null → ''

    // Ocultar la línea de formacion2 si no existe
    const formacion2El = document.getElementById('fichaFormacion2');
    if (formacion2El) {
        formacion2El.style.display = profesional.formacion2 ? 'block' : 'none';
    }

    profesionalSeleccionado        = memberId;
    modal.style.display            = 'block';
    document.body.style.overflow   = 'hidden';

    setTimeout(() => { modal.scrollTop = 0; }, 10);

    // Abrir primera sección del acordeón por defecto
    const firstContent = modal.querySelector('.section-content');
    const firstHeader  = modal.querySelector('.section-header');
    firstContent?.classList.add('active');
    firstHeader?.classList.add('active');
}
// ==================== CLASE: UI MANAGER (EQUIPO) ====================

class UIManager {

    constructor() {
        this._setupElements();
    }

    _setupElements() {
        this.logoutBtn        = document.getElementById('logoutBtn');
        this.userWelcome      = document.getElementById('userWelcome');
        this.ctaHelperText    = document.getElementById('ctaHelperText');
        this.hamburger        = document.getElementById('hamburger');
        this.navMenu          = document.getElementById('navMenu');
        this.gatedElements    = document.querySelectorAll('.nav-item-gated');
        this.gatedSections    = document.querySelectorAll('.gated-section');
        this.appointmentModal = document.getElementById('appointmentModal');
        this.closeModalBtn    = document.getElementById('closeModal');
        this.appointmentForm  = document.getElementById('appointmentForm');
        this.fichaModal    = document.getElementById('fichaModal');
        this.closeFichaBtn = document.getElementById('closeFichaModal');
    }

    init() {
        this._setupNavigation();
        this._setupAppointmentModal();
        this._setupFichaModal();
        this._setMinDate();
        this.updateUIBasedOnAuth();
        console.log('✅ Equipo listo');
    }

    // ─── Modal ficha ──────────────────────────────────────────────────────────────

    _setupFichaModal() {
        if (!this.fichaModal) return;

        // Cerrar con botón ×
        this.closeFichaBtn?.addEventListener('click', () => this._closeFichaModal());

        // Cerrar al hacer click en el overlay
        this.fichaModal.addEventListener('click', e => {
            if (e.target === this.fichaModal) this._closeFichaModal();
        });

        // Cerrar con Escape
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && this.fichaModal.style.display === 'block') {
                this._closeFichaModal();
            }
        });

        // Acordeón de secciones dentro de la ficha
        document.querySelectorAll('.section-header').forEach(header => {
            header.addEventListener('click', () => {
                const content = header.nextElementSibling;
                header.classList.toggle('active');
                content?.classList.toggle('active');
            });
        });
    }

    _closeFichaModal() {
        if (!this.fichaModal) return;
        this.fichaModal.style.display = 'none';
        document.body.style.overflow  = 'auto';
    }

    // ─── Navegación ───────────────────────────────────────────────

    _setupNavigation() {
        this.hamburger?.addEventListener('click', () => {
            this.hamburger.classList.toggle('active');
            this.navMenu?.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => this._closeHamburger());
        });
        this.logoutBtn?.addEventListener('click', () => this._handleLogout());
    }
    _handleLogout() {
        if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
            window.authManager.logout();
            window.location.href = '../index/index.html';
            this._showNotification('Sesión cerrada correctamente', 'success');
            this.updateUIBasedOnAuth();
        }
    }
    _showNotification(message, type = 'success') {
        const n = document.createElement('div');
        n.textContent = message;
        Object.assign(n.style, {
            position:     'fixed',
            top:          '100px',
            right:        '20px',
            padding:      '20px 30px',
            borderRadius: '10px',
            fontWeight:   '500',
            zIndex:       '3000',
            maxWidth:     '400px',
            boxShadow:    '0 5px 20px rgba(0,0,0,0.2)',
            animation:    'slideInRight 0.5s ease',
            background:   type === 'success'
                ? 'linear-gradient(135deg, #DFF5E1, #CFE8F6)'
                : 'linear-gradient(135deg, #FF6B6B, #FFB8D1)',
            color: type === 'success' ? '#2C3E50' : '#fff',
        });
        document.body.appendChild(n);

        setTimeout(() => {
            n.style.animation = 'slideOutRight 0.5s ease';
            n.addEventListener('animationend', () => n.remove(), { once: true });
        }, 5000);
    }

    _closeHamburger() {
        this.hamburger?.classList.remove('active');
        this.navMenu?.classList.remove('active');
    }

    // ─── Auth UI ──────────────────────────────────────────────────

    updateUIBasedOnAuth() {
        const isLoggedIn    = window.authManager?.isLoggedIn() ?? false;
        const user          = isLoggedIn ? window.authManager.getCurrentUser() : null;
        const heroNotLogged = document.getElementById('heroRightNotLogged');
        const heroLogged    = document.getElementById('heroRightLogged');

        if (this.loginBtn)     this.loginBtn.style.display     = isLoggedIn ? 'none'  : 'block';
        if (this.logoutBtn)    this.logoutBtn.style.display    = isLoggedIn ? 'block' : 'none';
        if (this.ctaHelperText) this.ctaHelperText.style.display = isLoggedIn ? 'none' : 'block';

        if (this.userWelcome) {
            this.userWelcome.style.display = isLoggedIn ? 'block' : 'none';
            if (isLoggedIn) this.userWelcome.textContent = `Bienvenido, ${user.name}`;
        }

        this.gatedElements.forEach(el => { el.style.display = isLoggedIn ? 'block' : 'none'; });

        if (heroNotLogged) heroNotLogged.style.display = isLoggedIn ? 'none'  : 'block';
        if (heroLogged)    heroLogged.style.display    = isLoggedIn ? 'block' : 'none';

        if (this.gatedSections?.length) {
            this.gatedSections.forEach(s => { s.style.display = isLoggedIn ? 'block' : 'none'; });
        }
    }

    // ─── Modal cita ───────────────────────────────────────────────

    _setupAppointmentModal() {
        if (!this.appointmentModal) return;

        this.closeModalBtn?.addEventListener('click', () => this._closeModal());

        window.addEventListener('click', e => {
            if (e.target === this.appointmentModal) this._closeModal();
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && this.appointmentModal.style.display === 'block') {
                this._closeModal();
            }
        });

        this.appointmentForm?.addEventListener('submit', e => this._handleSubmit(e));
    }

    openAppointmentModal() {
        if (!window.authManager?.isLoggedIn()) {
            alert('Debes iniciar sesión para pedir cita');
            return;
        }
        if (!this.appointmentModal) return;

        const user     = window.authManager.getCurrentUser();
        const nombreEl = document.getElementById('nombre');
        const emailEl  = document.getElementById('email');
        if (nombreEl) nombreEl.value = user?.name  ?? '';
        if (emailEl)  emailEl.value  = user?.email ?? '';

        this.appointmentModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    _closeModal() {
        if (!this.appointmentModal) return;
        this.appointmentModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    _handleSubmit(e) {
        e.preventDefault();
        const get = id => document.getElementById(id)?.value.trim() ?? '';

        const formData = {
            nombre:       get('nombre'),
            email:        get('email'),
            telefono:     get('telefono'),
            fecha:        get('fecha'),
            especialidad: get('especialidad-buscar'),
            mensaje:      get('mensaje'),
        };

        if (!formData.nombre || !formData.email || !formData.telefono || !formData.fecha) {
            alert('Por favor completa todos los campos obligatorios');
            return;
        }
        if (!this._validateEmail(formData.email))    { alert('Email inválido');    return; }
        if (!this._validatePhone(formData.telefono)) { alert('Teléfono inválido'); return; }

        console.log('📋 Cita solicitada:', formData);
        alert('¡Solicitud enviada con éxito!');
        this.appointmentForm?.reset();
        this._closeModal();
    }

    // ─── Utilidades ───────────────────────────────────────────────

    _setMinDate() {
        const fechaInput = document.getElementById('fecha');
        if (fechaInput) {
            fechaInput.setAttribute('min', new Date().toISOString().split('T')[0]);
        }
    }

    _validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    _validatePhone(phone) {
        return /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/.test(phone);
    }
    
}

// ─── Inicialización ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    try {
        const uiManager = new UIManager();
        uiManager.init();
    } catch (error) {
        console.error('❌ Error al inicializar equipo.js:', error);
    }
});