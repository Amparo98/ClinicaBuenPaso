// ==================== CLASE: UI MANAGER ====================

class UIManager {

    constructor() {
        this._setupElements();
    }

    _setupElements() {
        this.loginBtn              = document.getElementById('loginBtn');
        this.logoutBtn             = document.getElementById('logoutBtn');
        this.authModal             = document.getElementById('authModal');
        this.closeAuthModalBtn     = document.getElementById('closeAuthModal');
        this.loginForm             = document.getElementById('loginForm');
        this.registerForm          = document.getElementById('registerForm');
        this.loginFormContainer    = document.getElementById('loginFormContainer');
        this.registerFormContainer = document.getElementById('registerFormContainer');
        this.toggleToRegister      = document.getElementById('toggleToRegister');
        this.toggleToLogin         = document.getElementById('toggleToLogin');
        this.ctaButton             = document.getElementById('ctaButton');
        this.appointmentModal      = document.getElementById('appointmentModal');
        this.closeModalBtn         = document.getElementById('closeModal');
        this.appointmentForm       = document.getElementById('appointmentForm');
        this.userWelcome           = document.getElementById('userWelcome');
        this.ctaHelperText         = document.getElementById('ctaHelperText');
        this.hamburger             = document.getElementById('hamburger');
        this.navMenu               = document.getElementById('navMenu');
        this.header                = document.querySelector('.header');
        this.gatedElements         = document.querySelectorAll('.nav-item-gated');
        this.gatedSections         = document.querySelectorAll('.gated-section');
        this.equipoCard            = document.getElementById('equipoCard');
    }

    init() {
        console.log('🚀 Iniciando sistema...');
        this._setupAuthListeners();
        this._setupFormListeners();
        this._setupNavigationListeners();
        this._setupAppointmentListeners();
        this._setupEquipoCard();
        this._setupFAQListeners();
        this._setupSpecialistsModal();
        this.updateUIBasedOnAuth();
        this._addAnimationStyles();
        console.log('✅ Sistema listo');
    }

    // ─── Auth listeners ───────────────────────────────────────────

    _setupAuthListeners() {
        this.loginBtn?.addEventListener('click', () => this._openAuthModal());
        this.logoutBtn?.addEventListener('click', () => this._handleLogout());
        this.closeAuthModalBtn?.addEventListener('click', () => this._closeAuthModal());

        this.toggleToRegister?.addEventListener('click', e => {
            e.preventDefault();
            this._switchToRegisterForm();
        });
        this.toggleToLogin?.addEventListener('click', e => {
            e.preventDefault();
            this._switchToLoginForm();
        });

        window.addEventListener('click', e => {
            if (e.target === this.authModal) this._closeAuthModal();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && this.authModal?.style.display === 'block') {
                this._closeAuthModal();
            }
        });
    }

    _setupFormListeners() {
        this.loginForm?.addEventListener('submit', e => this._handleLogin(e));
        this.registerForm?.addEventListener('submit', e => this._handleRegister(e));
    }

    _setupNavigationListeners() {
        this.hamburger?.addEventListener('click', () => this._toggleHamburger());

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => this._closeHamburger());
        });

        window.addEventListener('scroll', () => this._closeHamburger());

        document.addEventListener('click', e => {
            if (!e.target.closest('.navbar')) this._closeHamburger();
        });
    }

    _setupAppointmentListeners() {
        this.ctaButton?.addEventListener('click', () => {
            if (!window.authManager?.isLoggedIn()) {
                this.showNotification('Por favor, inicia sesión para solicitar una cita', 'error');
                this._openAuthModal();
                return;
            }
            this._openAppointmentModal();
        });

        this.closeModalBtn?.addEventListener('click', () => this._closeAppointmentModal());

        window.addEventListener('click', e => {
            if (e.target === this.appointmentModal) this._closeAppointmentModal();
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && this.appointmentModal?.style.display === 'block') {
                this._closeAppointmentModal();
            }
        });

        this.appointmentForm?.addEventListener('submit', e => this._handleAppointmentSubmit(e));

        // Fecha mínima
        const fechaInput = document.getElementById('fecha');
        if (fechaInput) {
            fechaInput.setAttribute('min', new Date().toISOString().split('T')[0]);
        }

        this._setupReserveForm();

        const citaOnlineBtn = document.getElementById('citaOnlineBtn');
        citaOnlineBtn?.addEventListener('click', e => {
            e.preventDefault();
            if (!window.authManager?.isLoggedIn()) {
                this.showNotification('Inicia sesión para reservar una cita online', 'error');
                this._openAuthModal();
                return;
            }
            this._openAppointmentModal();
        });
    }

    _setupReserveForm() {
        const clinicaSelector = document.querySelector('.clinica-selector');
        const clinicaInput    = document.getElementById('clinicaSelect');
        const clinicaDropdown = document.getElementById('clinicaDropdown');
        const clinicaArrow    = document.querySelector('.clinica-arrow');
        const clinicaBackBtn  = document.getElementById('clinicaBackBtn');
        const step1           = document.getElementById('step1');
        const step2           = document.getElementById('step2');
        const reserveForm     = document.getElementById('reserveForm');

        if (!clinicaSelector) return;

        clinicaInput?.addEventListener('click', e => {
            e.stopPropagation();
            clinicaSelector.classList.toggle('active');
        });

        clinicaArrow?.addEventListener('click', e => {
            e.stopPropagation();
            clinicaSelector.classList.toggle('active');
        });

        document.querySelectorAll('.clinica-option').forEach(option => {
            option.addEventListener('click', e => {
                e.stopPropagation();
                const fullText = option.getAttribute('data-full');
                if (clinicaInput) clinicaInput.value = fullText;
                clinicaSelector.classList.remove('active');
                if (step1) step1.style.display = 'none';
                if (step2) step2.style.display = 'flex';
                if (clinicaBackBtn) clinicaBackBtn.style.display = 'block';
                const dir = document.getElementById('reserveDireccion');
                if (dir) dir.value = fullText;
            });
        });

        clinicaBackBtn?.addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            if (clinicaInput) clinicaInput.value = '';
            clinicaSelector.classList.remove('active');
            if (step1) step1.style.display = 'flex';
            if (step2) step2.style.display = 'none';
            if (clinicaBackBtn) clinicaBackBtn.style.display = 'none';
            ['reserveNombre', 'reserveTelefono', 'reserveEmail', 'reserveDireccion'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
            const privacy     = document.getElementById('privacyCheck2');
            const commercial  = document.getElementById('commercialCheck');
            if (privacy)    privacy.checked    = false;
            if (commercial) commercial.checked = false;
        });

        document.addEventListener('click', e => {
            if (!clinicaSelector.contains(e.target)) {
                clinicaSelector.classList.remove('active');
            }
        });

        clinicaDropdown?.addEventListener('click', e => e.stopPropagation());

        reserveForm?.addEventListener('submit', e => this._handleReserveSubmit(e));
    }

    _handleReserveSubmit(e) {
        e.preventDefault();

        const get = id => document.getElementById(id)?.value.trim() ?? '';

        const formData = {
            clinica:    get('clinicaSelect'),
            nombre:     get('reserveNombre'),
            telefono:   get('reserveTelefono'),
            email:      get('reserveEmail'),
            direccion:  get('reserveDireccion'),
            privacy:    document.getElementById('privacyCheck2')?.checked ?? false,
            commercial: document.getElementById('commercialCheck')?.checked ?? false,
        };

        if (!formData.clinica)  { this.showNotification('Por favor selecciona una clínica', 'error');          return; }
        if (!formData.nombre)   { this.showNotification('El nombre es requerido', 'error');                    return; }
        if (!formData.telefono) { this.showNotification('El teléfono es requerido', 'error');                  return; }
        if (!this._validatePhone(formData.telefono)) { this.showNotification('Teléfono inválido', 'error');    return; }
        if (!formData.email)    { this.showNotification('El email es requerido', 'error');                     return; }
        if (!this._validateEmail(formData.email))    { this.showNotification('Email inválido', 'error');       return; }

        console.log('📞 Solicitud de llamada recibida:', formData);
        this.showNotification('¡Solicitud recibida! Te llamaremos pronto.', 'success');
        document.getElementById('reserveForm')?.reset();

        setTimeout(() => {
            const step1        = document.getElementById('step1');
            const step2        = document.getElementById('step2');
            const backBtn      = document.getElementById('clinicaBackBtn');
            const clinicaInput = document.getElementById('clinicaSelect');
            if (step1)        step1.style.display       = 'flex';
            if (step2)        step2.style.display       = 'none';
            if (backBtn)      backBtn.style.display     = 'none';
            if (clinicaInput) clinicaInput.value        = '';
        }, 1500);
    }

    _setupEquipoCard() {
        this.equipoCard?.addEventListener('click', () => {
            const section = document.getElementById('equipo');
            if (!section) return;
            section.style.display = 'block';
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // ─── Formularios ──────────────────────────────────────────────

    _handleLogin(e) {
        e.preventDefault();
        const email    = document.getElementById('loginEmail')?.value.trim() ?? '';
        const password = document.getElementById('loginPassword')?.value.trim() ?? '';

        if (!this._validateEmail(email)) {
            this.showNotification('Email inválido', 'error');
            return;
        }

        const result = window.authManager.login(email, password);
        if (result.success) {
            this.showNotification(result.message, 'success');
            this.loginForm?.reset();
            this._closeAuthModal();
            this.updateUIBasedOnAuth();
        } else {
            this.showNotification(result.message, 'error');
        }
    }

    _handleRegister(e) {
        e.preventDefault();
        const name      = document.getElementById('registerName')?.value.trim() ?? '';
        const email     = document.getElementById('registerEmail')?.value.trim() ?? '';
        const password  = document.getElementById('registerPassword')?.value.trim() ?? '';
        const password2 = document.getElementById('registerPassword2')?.value.trim() ?? '';

        if (!name) {
            this.showNotification('El nombre es requerido', 'error');
            return;
        }
        if (!this._validateEmail(email)) {
            this.showNotification('Email inválido', 'error');
            return;
        }

        const result = window.authManager.register(name, email, password, password2);
        if (result.success) {
            this.showNotification(result.message, 'success');
            this.registerForm?.reset();
            this._closeAuthModal();
            this.updateUIBasedOnAuth();
        } else {
            this.showNotification(result.message, 'error');
        }
    }

    _handleLogout() {
        if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
            window.authManager.logout();
            this.showNotification('Sesión cerrada correctamente', 'success');
            this.updateUIBasedOnAuth();
        }
    }

    _handleAppointmentSubmit(e) {
        e.preventDefault();
        const get = id => document.getElementById(id)?.value.trim() ?? '';

        const formData = {
            nombre:       get('nombre'),
            email:        get('email'),
            telefono:     get('telefono'),
            fecha:        get('fecha'),
            especialidad: get('especialidad'),
            mensaje:      get('mensaje'),
        };

        if (!formData.nombre || !formData.email || !formData.telefono || !formData.fecha || !formData.especialidad) {
            this.showNotification('Por favor, completa todos los campos obligatorios', 'error');
            return;
        }
        if (!this._validateEmail(formData.email)) {
            this.showNotification('Email inválido', 'error');
            return;
        }
        if (!this._validatePhone(formData.telefono)) {
            this.showNotification('Teléfono inválido', 'error');
            return;
        }

        console.log('📋 Cita solicitada:', formData);
        this.showNotification('¡Solicitud enviada con éxito! Nos pondremos en contacto pronto.', 'success');
        this.appointmentForm?.reset();

        setTimeout(() => this._closeAppointmentModal(), 2000);
    }

    // ─── Auth UI ──────────────────────────────────────────────────

    updateUIBasedOnAuth() {
        const isLoggedIn      = window.authManager?.isLoggedIn() ?? false;
        const user            = isLoggedIn ? window.authManager.getCurrentUser() : null;
        const heroNotLogged   = document.getElementById('heroRightNotLogged');
        const heroLogged      = document.getElementById('heroRightLogged');

        if (this.loginBtn)  this.loginBtn.style.display  = isLoggedIn ? 'none'  : 'block';
        if (this.logoutBtn) this.logoutBtn.style.display = isLoggedIn ? 'block' : 'none';
        if (this.ctaHelperText) this.ctaHelperText.style.display = isLoggedIn ? 'none' : 'block';

        if (this.userWelcome) {
            this.userWelcome.style.display = isLoggedIn ? 'block' : 'none';
            if (isLoggedIn) this.userWelcome.textContent = `Bienvenido, ${user.name}`;
        }

        this.gatedElements.forEach(el => { el.style.display = isLoggedIn ? 'block' : 'none'; });

        if (heroNotLogged) heroNotLogged.style.display = isLoggedIn ? 'none'  : 'block';
        if (heroLogged)    heroLogged.style.display    = isLoggedIn ? 'block' : 'none';

        if (this.gatedSections?.length) this._updateGatedSections(isLoggedIn);
    }

    _updateGatedSections(isLoggedIn) {
        this.gatedSections.forEach(s => { s.style.display = isLoggedIn ? 'block' : 'none'; });
    }

    // ─── Modales ──────────────────────────────────────────────────

    _openAuthModal() {
        if (!this.authModal) return;
        this.authModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    _closeAuthModal() {
        if (!this.authModal) return;
        this.authModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        this._switchToLoginForm();
    }

    _openAppointmentModal() {
        if (!this.appointmentModal) return;
        const user    = window.authManager?.getCurrentUser();
        const nombreEl = document.getElementById('nombre');
        const emailEl  = document.getElementById('email');
        if (nombreEl) nombreEl.value = user?.name  ?? '';
        if (emailEl)  emailEl.value  = user?.email ?? '';
        this.appointmentModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    _closeAppointmentModal() {
        if (!this.appointmentModal) return;
        this.appointmentModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    _switchToRegisterForm() {
        if (this.loginFormContainer)    this.loginFormContainer.style.display    = 'none';
        if (this.registerFormContainer) this.registerFormContainer.style.display = 'block';
    }

    _switchToLoginForm() {
        if (this.loginFormContainer)    this.loginFormContainer.style.display    = 'block';
        if (this.registerFormContainer) this.registerFormContainer.style.display = 'none';
    }

    // ─── Hamburguesa ──────────────────────────────────────────────

    _toggleHamburger() {
        this.hamburger?.classList.toggle('active');
        this.navMenu?.classList.toggle('active');
    }

    _closeHamburger() {
        this.hamburger?.classList.remove('active');
        this.navMenu?.classList.remove('active');
    }

    // ─── FAQ ──────────────────────────────────────────────────────

    _setupFAQListeners() {
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const item = question.parentElement;
                document.querySelectorAll('.faq-item.active').forEach(open => {
                    if (open !== item) open.classList.remove('active');
                });
                item.classList.toggle('active');
            });
        });
    }

    // ─── Modal especialistas ──────────────────────────────────────

    _setupSpecialistsModal() {
        const specialistModal = document.getElementById('specialistModal');
        if (!specialistModal) return;

        const closeBtn      = document.getElementById('closeSpecialist');
        const overlay       = document.getElementById('modalOverlay');
        const tabBtns       = document.querySelectorAll('.tab-btn');

        const SPECIALISTS_DATA = {
            'dr-Angel': {
                name:  'Ángel Punzón Sánchez',
                title: 'Doble grado en Podología y Medicina',
                description: 'Soy Dr. Ángel Punzón Sánchez, profesional sanitario con el doble grado en Enfermería y Podología. Cuento además con un Máster en Gestión y Dirección de Centros Sanitarios, lo que me permite ofrecer una atención especializada y cercana a cada paciente, combinando mi experiencia clínica con una visión integral del entorno sanitario.',
                image:       '../images/Angel.png',
            },
            'dra-esperanza': {
                name:  'Dra. Esperanza Delgado Ruiz',
                title: 'Doble grado en Enfermería y Podología',
                description: 'Soy Dra. Esperanza Delgado Ruiz, profesional sanitaria con el doble grado en Enfermería y Podología. Cuento con un Máster en Atención al Paciente Crónico y Educación para la Salud, lo que me permite acompañar a cada paciente en su proceso de manera continua, ofreciendo un cuidado personalizado y fomentando hábitos saludables que mejoren su calidad de vida.',
                image:       '../images/Esperanza.png',
            },
            'dra-luciaG': {
                name:  'Dra. Lucía Gallardo Moraleda',
                title: 'Doble grado en Podología y Medicina',
                description: 'Soy la Dra. Lucía González Moraleda, profesional sanitaria con el doble grado en Enfermería y Podología, y el grado en Fisioterapia. Complemento mi formación con un Máster en Podología Deportiva y Rehabilitación, lo que me permite ofrecer una atención integral enfocada en la recuperación funcional y el rendimiento físico, adaptándome a las necesidades de cada paciente tanto en el ámbito deportivo como en el rehabilitador.',
                image:       '../images/LuciaG.png',
            },
            'dra-luciaT': {
                name:  'Dra. Lucía de todos los santos Gallardo Fernández',
                title: 'Grado en Enfermería',
                description: 'Soy la Dra. Lucía de los Santos Gallardo Fernández, profesional sanitaria con el Grado en Enfermería y el Grado en Psicología. Cuento además con un Máster en Psicología General Sanitaria, lo que me permite abordar la salud desde una perspectiva global, integrando el cuidado físico y el bienestar emocional para ofrecer una atención completa y humana a cada paciente.',
                image:       '../images/LuciaT.png',
            },
            'dra-mariaS': {
                name:  'Dra. María Sarabia Ruiz',
                title: 'Grado en Enfermería',
                description: 'Soy la Dra. María Sarabia Ruiz, profesional sanitaria con el Grado en Enfermería y Técnico Superior en Nutrición Humana y Dietética. Esta combinación me permite ofrecer una atención integral donde el cuidado de la salud y una alimentación equilibrada van de la mano, ayudando a cada paciente a alcanzar su bienestar desde un enfoque cercano y personalizado.',
                image:       '../images/Maria.png',
            },
        };

        document.querySelectorAll('.specialist-card').forEach(card => {
            card.addEventListener('click', () => {
                const data = SPECIALISTS_DATA[card.getAttribute('data-specialist')];
                if (!data) return;

                const nameEl = document.getElementById('specialistName');
                const titleEl = document.getElementById('specialistTitle');
                const descEl  = document.getElementById('specialistDescription');
                const imgEl   = document.getElementById('specialistImageA');

                if (nameEl)  nameEl.textContent  = data.name;
                if (titleEl) titleEl.textContent = data.title;
                if (descEl)  descEl.innerHTML    = `<p>${data.description}</p>`;
                if (imgEl) {
                if (data.image) {
                    imgEl.src             = data.image;
                    imgEl.alt             = data.name;
                    imgEl.style.display   = 'block';
                } else {
                    imgEl.style.display   = 'none';
                }
                }

                specialistModal.style.display = 'block';
                document.body.style.overflow  = 'hidden';
            });
        });

        const closeModal = () => {
            specialistModal.style.display = 'none';
            document.body.style.overflow  = 'auto';
        };

        closeBtn?.addEventListener('click', closeModal);
        overlay?.addEventListener('click', closeModal);
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    // ─── Notificaciones ───────────────────────────────────────────

    showNotification(message, type = 'success') {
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

    // ─── Validaciones ─────────────────────────────────────────────

    _validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    _validatePhone(phone) {
        return /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/.test(phone);
    }

    // ─── Animaciones ──────────────────────────────────────────────

    _addAnimationStyles() {
        if (document.getElementById('ui-anim-styles')) return;
        const style = document.createElement('style');
        style.id = 'ui-anim-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(400px); opacity: 0; }
                to   { transform: translateX(0);     opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0);     opacity: 1; }
                to   { transform: translateX(400px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ─── Función global para redirigir a cita ────────────────────────────────────

function irAConsultaConDatos() {
    if (!window.authManager?.isLoggedIn()) {
        alert('Debes iniciar sesión para consultar');
        return;
    }
    const user   = window.authManager.getCurrentUser();
    const params = new URLSearchParams({
        nombre:           user.name    ?? '',
        email:            user.email   ?? '',
        telefono:         user.phone   ?? '',
        esConsultaGeneral: 'true',
    });
    window.location.href = `./cita/cita.html?${params.toString()}`;
}

// ─── Inicialización ───────────────────────────────────────────────────────────

let uiManager;

document.addEventListener('DOMContentLoaded', () => {
    try {
        uiManager = new UIManager();
        uiManager.init();
        console.log('✅ Aplicación cargada');
        console.log('📧 Usuario demo: demo@clinica.com / demo123');
    } catch (error) {
        console.error('❌ Error al inicializar:', error);
    }
});