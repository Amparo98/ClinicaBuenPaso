/**
 * ==================== AUTH MANAGER ====================
 * Archivo compartido por todas las páginas.
 */

const CONFIG = {
    STORAGE_KEY: 'clinica_users',
    SESSION_KEY: 'clinica_session',
    MIN_PASSWORD_LENGTH: 6,
    DEMO_USERS: [
        { id: 1, name: 'Usuario Demo', email: 'demo@clinica.com', password: 'demo123' },
    ],
};

class AuthManager {

    constructor() {
        this._currentUser = null;
        this._initializeStorage();
        this._loadSession();
    }

    _initializeStorage() {
        try {
            if (!localStorage.getItem(CONFIG.STORAGE_KEY)) {
                localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(CONFIG.DEMO_USERS));
            }
        } catch (err) {
            console.error('AuthManager: no se pudo inicializar el storage.', err);
        }
    }

    _loadSession() {
        try {
            const raw = localStorage.getItem(CONFIG.SESSION_KEY);
            if (raw) this._currentUser = JSON.parse(raw);
        } catch {
            localStorage.removeItem(CONFIG.SESSION_KEY);
        }
    }

    _getAllUsers() {
        try {
            const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    }

    _saveUsers(users) {
        try {
            localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(users));
        } catch (err) {
            console.error('AuthManager: no se pudo guardar usuarios.', err);
        }
    }

    _setSession(user) {
        try {
            this._currentUser = { ...user };
            localStorage.setItem(CONFIG.SESSION_KEY, JSON.stringify(this._currentUser));
        } catch (err) {
            console.error('AuthManager: no se pudo guardar la sesión.', err);
        }
    }

    findUserByEmail(email) {
        return this._getAllUsers().find(u => u.email === email.toLowerCase()) ?? null;
    }

    login(email, password) {
        if (!email || !password) {
            return { success: false, message: 'Email y contraseña son obligatorios' };
        }
        const user = this.findUserByEmail(email);
        if (!user || user.password !== password) {
            return { success: false, message: 'Email o contraseña incorrectos' };
        }
        this._setSession(user);
        return { success: true, message: 'Sesión iniciada correctamente' };
    }

    register(name, email, password, password2) {
        if (!name?.trim()) {
            return { success: false, message: 'El nombre es obligatorio' };
        }
        if (password !== password2) {
            return { success: false, message: 'Las contraseñas no coinciden' };
        }
        if (password.length < CONFIG.MIN_PASSWORD_LENGTH) {
            return { success: false, message: `La contraseña debe tener al menos ${CONFIG.MIN_PASSWORD_LENGTH} caracteres` };
        }
        const normalizedEmail = email.toLowerCase();
        if (this.findUserByEmail(normalizedEmail)) {
            return { success: false, message: 'Este email ya está registrado' };
        }
        const users = this._getAllUsers();
        const maxId = users.reduce((max, u) => Math.max(max, u.id ?? 0), 0);
        const newUser = { id: maxId + 1, name: name.trim(), email: normalizedEmail, password };
        users.push(newUser);
        this._saveUsers(users);
        this._setSession(newUser);
        return { success: true, message: 'Cuenta creada y sesión iniciada' };
    }

    logout() {
        this._currentUser = null;
        try {
            localStorage.removeItem(CONFIG.SESSION_KEY);
        } catch (err) {
            console.error('AuthManager: no se pudo cerrar sesión.', err);
        }
    }

    isLoggedIn() {
        return this._currentUser !== null;
    }

    getCurrentUser() {
        return this._currentUser ? { ...this._currentUser } : null;
    }
}

window.authManager = new AuthManager();