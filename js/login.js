// Login Page JavaScript for Velvet Vogue

// DOM elements
const loginFormContainer = document.getElementById('login-form-container');
const registerFormContainer = document.getElementById('register-form-container');
const showRegisterBtn = document.getElementById('show-register');
const showLoginBtn = document.getElementById('show-login');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const passwordToggles = document.querySelectorAll('.password-toggle');
const passwordStrength = document.getElementById('password-strength');

// Initialize login page
document.addEventListener('DOMContentLoaded', function() {
    initializeLoginPage();
    setupEventListeners();
});

// Initialize login page
function initializeLoginPage() {
    console.log('Login page initialized');
}

// Setup event listeners
function setupEventListeners() {
    // Form switching
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', showRegisterForm);
    }
    
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', showLoginForm);
    }
    
    // Form submissions
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('click', handleRegister);
    }
    
    // Password toggles
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', togglePasswordVisibility);
    });
    
    // Password strength indicator
    const registerPassword = document.getElementById('register-password');
    if (registerPassword) {
        registerPassword.addEventListener('input', checkPasswordStrength);
    }
    
    // Form validation
    setupFormValidation();
}

// Show register form
function showRegisterForm(e) {
    e.preventDefault();
    
    if (loginFormContainer) loginFormContainer.style.display = 'none';
    if (registerFormContainer) registerFormContainer.style.display = 'block';
    
    // Update page title
    document.title = 'Sign Up - Velvet Vogue';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show login form
function showLoginForm(e) {
    e.preventDefault();
    
    if (registerFormContainer) registerFormContainer.style.display = 'none';
    if (loginFormContainer) loginFormContainer.style.display = 'block';
    
    // Update page title
    document.title = 'Login - Velvet Vogue';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Toggle password visibility
function togglePasswordVisibility(e) {
    const toggle = e.target.closest('.password-toggle');
    const input = toggle.parentNode.querySelector('input');
    const icon = toggle.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.setAttribute('data-feather', 'eye-off');
    } else {
        input.type = 'password';
        icon.setAttribute('data-feather', 'eye');
    }
    
    feather.replace();
}

// Check password strength
function checkPasswordStrength(e) {
    const password = e.target.value;
    const strength = calculatePasswordStrength(password);
    
    if (passwordStrength) {
        passwordStrength.innerHTML = generatePasswordStrengthHTML(strength);
        passwordStrength.className = `password-strength strength-${strength.level}`;
    }
}

// Calculate password strength
function calculatePasswordStrength(password) {
    let score = 0;
    let feedback = [];
    
    if (password.length >= 8) score += 1;
    else feedback.push('At least 8 characters');
    
    if (/[a-z]/.test(password)) score += 1;
    else feedback.push('Include lowercase letters');
    
    if (/[A-Z]/.test(password)) score += 1;
    else feedback.push('Include uppercase letters');
    
    if (/[0-9]/.test(password)) score += 1;
    else feedback.push('Include numbers');
    
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    else feedback.push('Include special characters');
    
    let level, label;
    if (score <= 2) {
        level = 'weak';
        label = 'Weak';
    } else if (score <= 3) {
        level = 'fair';
        label = 'Fair';
    } else if (score <= 4) {
        level = 'good';
        label = 'Good';
    } else {
        level = 'strong';
        label = 'Strong';
    }
    
    return { level, label, score, feedback };
}

// Generate password strength HTML
function generatePasswordStrengthHTML(strength) {
    const progress = (strength.score / 5) * 100;
    
    return `
        <div class="strength-bar">
            <div class="strength-fill" style="width: ${progress}%"></div>
        </div>
        <span class="strength-label">${strength.label}</span>
        <ul class="strength-feedback">
            ${strength.feedback.map(item => `<li>${item}</li>`).join('')}
        </ul>
    `;
}

// Setup form validation
function setupFormValidation() {
    // Login form validation
    if (loginForm) {
        const requiredFields = loginForm.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            field.addEventListener('blur', validateField);
            field.addEventListener('input', clearFieldError);
        });
    }
    
    // Register form validation
    if (registerForm) {
        const requiredFields = registerForm.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            field.addEventListener('blur', validateField);
            field.addEventListener('input', clearFieldError);
        });
        
        // Password confirmation validation
        const confirmPassword = document.getElementById('register-confirm-password');
        if (confirmPassword) {
            confirmPassword.addEventListener('blur', validatePasswordConfirmation);
        }
    }
}

// Validate individual field
function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    const fieldName = field.name;
    
    // Remove existing error
    clearFieldError(e);
    
    // Check if field is empty
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, `${getFieldLabel(field)} is required`);
        return false;
    }
    
    // Email validation
    if (fieldName === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Please enter a valid email address');
            return false;
        }
    }
    
    // Password validation for register form
    if (fieldName === 'password' && value) {
        if (value.length < 8) {
            showFieldError(field, 'Password must be at least 8 characters long');
            return false;
        }
    }
    
    return true;
}

// Validate password confirmation
function validatePasswordConfirmation(e) {
    const confirmField = e.target;
    const passwordField = document.getElementById('register-password');
    
    if (passwordField && confirmField.value !== passwordField.value) {
        showFieldError(confirmField, 'Passwords do not match');
        return false;
    }
    
    return true;
}

// Show field error
function showFieldError(field, message) {
    // Remove existing error
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Create error element
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    
    // Insert error after field
    field.parentNode.appendChild(errorElement);
    
    // Add error class to field
    field.classList.add('error');
}

// Clear field error
function clearFieldError(e) {
    const field = e.target;
    const errorElement = field.parentNode.querySelector('.field-error');
    
    if (errorElement) {
        errorElement.remove();
    }
    
    field.classList.remove('error');
}

// Get field label
function getFieldLabel(field) {
    const label = field.parentNode.querySelector('label');
    return label ? label.textContent.replace(' *', '') : 'This field';
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    // Validate form
    const requiredFields = loginForm.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showMessage('Please fill in all required fields correctly', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = loginForm.querySelector('.auth-submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    submitBtn.disabled = true;
    
    // Collect form data
    const formData = new FormData(loginForm);
    const data = Object.fromEntries(formData);
    
    // Simulate login (in a real application, this would send to a server)
    setTimeout(() => {
        // Simulate successful login
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
        
        showMessage('Login successful! Redirecting...', 'success');
        
        // Simulate redirect
        setTimeout(() => {
            // In a real application, this would redirect to the user's dashboard
            window.location.href = 'index.html';
        }, 1500);
        
    }, 2000);
}

// Handle register
function handleRegister(e) {
    e.preventDefault();
    
    // Validate form
    const requiredFields = registerForm.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    // Check password confirmation
    if (!validatePasswordConfirmation({ target: document.getElementById('register-confirm-password') })) {
        isValid = false;
    }
    
    if (!isValid) {
        showMessage('Please fill in all required fields correctly', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = registerForm.querySelector('.auth-submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    submitBtn.disabled = true;
    
    // Collect form data
    const formData = new FormData(registerForm);
    const data = Object.fromEntries(formData);
    
    // Simulate registration (in a real application, this would send to a server)
    setTimeout(() => {
        // Simulate successful registration
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
        
        showMessage('Account created successfully! Please sign in.', 'success');
        
        // Switch to login form
        setTimeout(() => {
            showLoginForm({ preventDefault: () => {} });
        }, 1500);
        
    }, 2000);
}

// Show message
function showMessage(message, type) {
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `message message-${type}`;
    messageElement.textContent = message;
    
    // Add to page
    document.body.appendChild(messageElement);
    
    // Show message
    setTimeout(() => {
        messageElement.classList.add('show');
    }, 100);
    
    // Remove message
    setTimeout(() => {
        messageElement.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(messageElement)) {
                document.body.removeChild(messageElement);
            }
        }, 300);
    }, 5000);
}

// Export functions for use in other scripts
window.loginModule = {
    showMessage
};
