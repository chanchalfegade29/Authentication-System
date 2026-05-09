// Static user data (simulating database)
const users = [
    { name: "Chanchal Fegade", email: "fegadechanchal@gmail.com", password: "password123" },
    { name: "John Doe", email: "johndoe@gmail.com", password: "password456" }
];

// Toggle between login and register forms
function showRegister() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
}

function showLogin() {
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}

// Toggle password visibility
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const button = field.nextElementSibling;
    
    if (field.type === 'password') {
        field.type = 'text';
        button.innerHTML = `
            <svg class="eye-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 4C5 4 1.73 7.11 1 10c.73 2.89 4 6 9 6s8.27-3.11 9-6c-.73-2.89-4-6-9-6zM3.5 10c.73-1.63 3.13-4 6.5-4s5.77 2.37 6.5 4c-.73 1.63-3.13 4-6.5 4s-5.77-2.37-6.5-4z"/>
                <path d="M10 8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                <line x1="2" y1="2" x2="18" y2="18" stroke="currentColor" stroke-width="2"/>
            </svg>
        `;
    } else {
        field.type = 'password';
        button.innerHTML = `
            <svg class="eye-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 4C5 4 1.73 7.11 1 10c.73 2.89 4 6 9 6s8.27-3.11 9-6c-.73-2.89-4-6-9-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
        `;
    }
}

// Password strength checker
document.getElementById('registerPassword')?.addEventListener('input', function(e) {
    const password = e.target.value;
    const strengthIndicator = document.getElementById('passwordStrength');
    
    if (password.length === 0) {
        strengthIndicator.className = 'password-strength';
        return;
    }
    
    let strength = 0;
    
    // Check length
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Check for numbers
    if (/\d/.test(password)) strength++;
    
    // Check for special characters
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
    
    // Check for uppercase and lowercase
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    
    if (strength <= 2) {
        strengthIndicator.className = 'password-strength weak';
    } else if (strength <= 4) {
        strengthIndicator.className = 'password-strength medium';
    } else {
        strengthIndicator.className = 'password-strength strong';
    }
});

// Handle login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Simulate authentication
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        showToast('Login successful! Welcome back, ' + user.name, 'success');
        
        // Store user session (using localStorage for demo)
        if (rememberMe) {
            localStorage.setItem('currentUser', JSON.stringify(user));
        }
        
        // Reset form
        document.getElementById('login').reset();
        
        // In a real app, redirect to dashboard
        setTimeout(() => {
            console.log('Redirecting to dashboard...');
        }, 1500);
    } else {
        showToast('Invalid email or password. Please try again.', 'error');
    }
}

// Handle registration
function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (password !== confirmPassword) {
        showToast('Passwords do not match!', 'error');
        return;
    }
    
    if (password.length < 8) {
        showToast('Password must be at least 8 characters long!', 'error');
        return;
    }
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        showToast('Email already exists! Please use a different email.', 'error');
        return;
    }
    
    // Add new user to array
    const newUser = { name, email, password };
    users.push(newUser);
    
    showToast('Account created successfully! Please login.', 'success');
    
    // Reset form and switch to login
    document.getElementById('register').reset();
    setTimeout(() => {
        showLogin();
    }, 1500);
}

// Toast notification
function showToast(message, type = 'success') {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon">${type === 'success' ? '✓' : '✕'}</div>
        <div class="toast-message">${message}</div>
    `;
    
    document.body.appendChild(toast);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Social login buttons (demo)
document.querySelectorAll('.btn-google, .btn-github').forEach(button => {
    button.addEventListener('click', function() {
        const provider = this.classList.contains('btn-google') ? 'Google' : 'GitHub';
        showToast(`${provider} login is not configured in this demo`, 'error');
    });
});

// Check if user is already logged in
window.addEventListener('load', function() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        showToast('Welcome back, ' + user.name + '!', 'success');
    }
});
