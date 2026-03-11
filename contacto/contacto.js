/**
 * ==================== SISTEMA DE CONTACTO ====================
 */

const CONTACT_CONFIG = {
    STORAGE_KEY: 'clinica_messages',  // FIX: constante que faltaba
};

class ContactManager {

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
        this.userWelcome           = document.getElementById('userWelcome');
        this.ctaHelperText         = document.getElementById('ctaHelperText');
        this.contactForm           = document.getElementById('contactForm');
        this.hamburger             = document.getElementById('hamburger');
        this.navMenu               = document.getElementById('navMenu');
        this.reserveBtn            = document.getElementById('reserveBtn');
        this.gatedElements         = document.querySelectorAll('.nav-item-gated');
        this.gatedSections         = document.querySelectorAll('.gated-section');
    }

    init() {
        this._setupAuthListeners();
        this._setupContactForm();      // FIX: nombre claro y llamada correcta
        this._setupNavigationListeners();
        this._setupReserveButton();
        this._addAnimationStyles();
        this.updateUIBasedOnAuth();
        console.log('🚀 Sistema de contacto iniciado');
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

        // FIX: los submit van aquí, no en un método aparte que no se llamaba
        this.loginForm?.addEventListener('submit', e => this._handleLogin(e));
        this.registerForm?.addEventListener('submit', e => this._handleRegister(e));

        window.addEventListener('click', e => {
            if (e.target === this.authModal) this._closeAuthModal();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && this.authModal?.style.display === 'block') {
                this._closeAuthModal();
            }
        });
    }

    // ─── Formulario de contacto ───────────────────────────────────

    _setupContactForm() {
        this.contactForm?.addEventListener('submit', e => this._handleFormSubmit(e));
    }

    _handleFormSubmit(e) {
        e.preventDefault();

        const get     = id => document.getElementById(id)?.value.trim() ?? '';
        const checked = id => document.getElementById(id)?.checked ?? false;

        const formData = {
            apellidos: get('contactApellidos'),
            nombre:    get('contactNombre'),
            email:     get('contactEmail'),
            domicilio: get('contactDomicilio'),
            poblacion: get('contactPoblacion'),
            cp:        get('contactCP'),
            provincia: get('contactProvincia'),
            pais:      get('contactPais'),
            telefono:  get('contactTelefono'),
            asunto:    get('contactAsunto'),
            mensaje:   get('contactMensaje'),
            privacy:   checked('privacyCheck'),
            timestamp: new Date().toLocaleString('es-ES'),
        };

        if (!this._validateForm(formData)) return;

        this._saveMessage(formData);
        this._showNotification('¡Mensaje enviado correctamente! Nos pondremos en contacto pronto.', 'success');
        console.log('📬 Mensaje guardado:', formData);

        this.contactForm.reset();
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 1500);
    }

    _validateForm(data) {
        const rules = [
            [!data.apellidos,                  'Los apellidos son requeridos'],
            [!data.nombre,                     'El nombre es requerido'],
            [!data.email,                      'El email es requerido'],
            [!this._validateEmail(data.email), 'Email inválido'],
            [!data.asunto,                     'El asunto es requerido'],
            [!data.mensaje,                    'El mensaje es requerido'],
            [data.mensaje.length < 10,         'El mensaje debe tener al menos 10 caracteres'],
            [!data.privacy,                    'Debe aceptar la política de privacidad'],
        ];

        for (const [condition, message] of rules) {
            if (condition) {
                this._showNotification(message, 'error');
                return false;
            }
        }
        return true;
    }

    // ─── Almacenamiento ───────────────────────────────────────────

    _saveMessage(formData) {
        try {
            const raw      = localStorage.getItem(CONTACT_CONFIG.STORAGE_KEY);
            const messages = raw ? JSON.parse(raw) : [];
            messages.push(formData);
            localStorage.setItem(CONTACT_CONFIG.STORAGE_KEY, JSON.stringify(messages));
        } catch (err) {
            console.error('Error al guardar el mensaje:', err);
        }
    }

    getMessages() {
        try {
            const raw = localStorage.getItem(CONTACT_CONFIG.STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    }

    // ─── Reserva ──────────────────────────────────────────────────

    _setupReserveButton() {
        if (!this.reserveBtn) return;
        this.reserveBtn.addEventListener('click', e => {
            e.preventDefault();
            this._showNotification('Redirigiendo a la página de citas...', 'success');
            setTimeout(() => { window.location.href = '../index/index.html#cita'; }, 800);
        });
    }

    // ─── Formularios auth ─────────────────────────────────────────

    _handleLogin(e) {
        e.preventDefault();
        const email    = document.getElementById('loginEmail')?.value.trim()    ?? '';
        const password = document.getElementById('loginPassword')?.value.trim() ?? '';

        if (!this._validateEmail(email)) {
            this._showNotification('Email inválido', 'error');
            return;
        }

        const result = window.authManager.login(email, password);
        if (result.success) {
            this._showNotification(result.message, 'success');
            this.loginForm?.reset();
            this._closeAuthModal();
            this.updateUIBasedOnAuth();
        } else {
            this._showNotification(result.message, 'error');
        }
    }

    _handleRegister(e) {
        e.preventDefault();
        const name      = document.getElementById('registerName')?.value.trim()      ?? '';
        const email     = document.getElementById('registerEmail')?.value.trim()     ?? '';
        const password  = document.getElementById('registerPassword')?.value.trim()  ?? '';
        const password2 = document.getElementById('registerPassword2')?.value.trim() ?? '';

        if (!name) {
            this._showNotification('El nombre es requerido', 'error');
            return;
        }
        if (!this._validateEmail(email)) {
            this._showNotification('Email inválido', 'error');
            return;
        }

        const result = window.authManager.register(name, email, password, password2);
        if (result.success) {
            this._showNotification(result.message, 'success');
            this.registerForm?.reset();
            this._closeAuthModal();
            this.updateUIBasedOnAuth();
        } else {
            this._showNotification(result.message, 'error');
        }
    }

    _handleLogout() {
        if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
            window.authManager.logout();
            window.location.href = '../index/index.html';
            this._showNotification('Sesión cerrada correctamente', 'success');
            this.updateUIBasedOnAuth();
        }
    }

    // ─── Auth UI ──────────────────────────────────────────────────

    updateUIBasedOnAuth() {
        const isLoggedIn    = window.authManager?.isLoggedIn() ?? false;
        const user          = isLoggedIn ? window.authManager.getCurrentUser() : null;
        const heroNotLogged = document.getElementById('heroRightNotLogged');
        const heroLogged    = document.getElementById('heroRightLogged');

        if (this.loginBtn)      this.loginBtn.style.display      = isLoggedIn ? 'none'  : 'block';
        if (this.logoutBtn)     this.logoutBtn.style.display     = isLoggedIn ? 'block' : 'none';
        if (this.ctaHelperText) this.ctaHelperText.style.display = isLoggedIn ? 'none'  : 'block';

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

    _switchToRegisterForm() {
        if (this.loginFormContainer)    this.loginFormContainer.style.display    = 'none';
        if (this.registerFormContainer) this.registerFormContainer.style.display = 'block';
    }

    _switchToLoginForm() {
        if (this.loginFormContainer)    this.loginFormContainer.style.display    = 'block';
        if (this.registerFormContainer) this.registerFormContainer.style.display = 'none';
    }

    // ─── Navegación ───────────────────────────────────────────────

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

    _toggleHamburger() {
        this.hamburger?.classList.toggle('active');
        this.navMenu?.classList.toggle('active');
    }

    _closeHamburger() {
        this.hamburger?.classList.remove('active');
        this.navMenu?.classList.remove('active');
    }

    // ─── Notificaciones ───────────────────────────────────────────

    _showNotification(message, type = 'success') {
        const n = document.createElement('div');
        n.className   = `notification ${type}`;
        n.textContent = message;
        document.body.appendChild(n);

        n.getBoundingClientRect();
        n.style.animation = 'slideInRight 0.5s ease forwards';

        setTimeout(() => {
            n.style.animation = 'slideOutRight 0.5s ease forwards';
            n.addEventListener('animationend', () => n.remove(), { once: true });
        }, 5000);
    }

    _addAnimationStyles() {
        if (document.getElementById('contact-anim-styles')) return;
        const style = document.createElement('style');
        style.id = 'contact-anim-styles';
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

    // ─── Validaciones ─────────────────────────────────────────────

    _validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    _validatePhone(phone) {
        return /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/.test(phone);
    }
}

// ─── Inicialización ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    try {
        const contactManager = new ContactManager();
        contactManager.init();
        const msgs = contactManager.getMessages();
        if (msgs.length > 0) console.log('📋 Mensajes guardados:', msgs);
    } catch (error) {
        console.error('❌ Error al inicializar contacto.js:', error);
    }
});