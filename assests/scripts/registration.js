const validateFullName = (name) => {
    if (!name || name.trim().length < 2) {
        return "El nombre debe tener al menos 2 caracteres";
    }
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(name)) {
        return "El nombre solo puede contener letras y espacios";
    }
    return null;
};

const validateEmail = (email) => {
    if (!email) {
        return "El correo electrónico es requerido";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return "Ingresa un correo electrónico válido";
    }
    return null;
};

const validatePassword = (password) => {
    if (!password) {
        return "La contraseña es requerida";
    }
    if (password.length < 8) {
        return "La contraseña debe tener al menos 8 caracteres";
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
        return "La contraseña debe contener al menos una mayúscula, una minúscula y un número";
    }
    return null;
};

const validateConfirmPassword = (password, confirmPassword) => {
    if (!confirmPassword) {
        return "Confirma tu contraseña";
    }
    if (password !== confirmPassword) {
        return "Las contraseñas no coinciden";
    }
    return null;
};

const showError = (fieldId, message) => {
    const errorElement = document.getElementById(`${fieldId}-error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    const input = document.getElementById(fieldId);
    if (input) {
        input.style.borderColor = '#ff4444';
    }
};

const clearError = (fieldId) => {
    const errorElement = document.getElementById(`${fieldId}-error`);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    const input = document.getElementById(fieldId);
    if (input) {
        input.style.borderColor = '#444';
    }
};

const showSuccess = (message) => {
    const successElement = document.getElementById('success-message');
    if (successElement) {
        successElement.textContent = message;
        successElement.style.display = 'block';
    }
};

const clearAllErrors = () => {
    const fields = ['fullName', 'email', 'password', 'confirmPassword'];
    fields.forEach(field => clearError(field));
    
    const successElement = document.getElementById('success-message');
    if (successElement) {
        successElement.style.display = 'none';
    }
};

const registration = () => {
    initPage();

    const form = document.getElementById("registration-form");

    const fields = ['fullName', 'email', 'password', 'confirmPassword'];

    fields.forEach(fieldId => {
        const input = document.getElementById(fieldId);

        input.addEventListener('blur', () => {
            const value = input.value.trim();
            let error = null;

            switch (fieldId) {
                case 'fullName':
                    error = validateFullName(value);
                    break;
                case 'email':
                    error = validateEmail(value);
                    break;
                case 'password':
                    error = validatePassword(value);
                    break;
                case 'confirmPassword':
                    const password = document.getElementById('password').value;
                    error = validateConfirmPassword(password, value);
                    break;
            }

            if (error) {
                showError(fieldId, error);
            } else {
                clearError(fieldId);
            }
        });

        input.addEventListener('input', () => {
            clearError(fieldId);
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        clearAllErrors();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const errors = {
            fullName: validateFullName(fullName),
            email: validateEmail(email),
            password: validatePassword(password),
            confirmPassword: validateConfirmPassword(password, confirmPassword)
        };

        const hasErrors = Object.values(errors).some(error => error !== null);

        if (hasErrors) {
            Object.keys(errors).forEach(fieldId => {
                if (errors[fieldId]) {
                    showError(fieldId, errors[fieldId]);
                }
            });
        } else {
            showSuccess("¡Registro exitoso! Tu cuenta ha sido creada correctamente.");
            
            const submitButton = form.querySelector('.btn-register');

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Registrado';
            }
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }
    });
};

document.addEventListener("DOMContentLoaded", registration);
