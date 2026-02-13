document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const messageDiv = document.getElementById('message');
    const loginBtn = document.getElementById('loginBtn');

    if (localStorage.getItem('token')) {
        window.location.href = 'dashboard.html';
    }

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Reset UI
        messageDiv.style.display = 'none';
        loginBtn.disabled = true;
        loginBtn.innerHTML = '<span>Verifying...</span>';

        try {
            const response = await api.post('/auth/login', { email, password });

            if (response.success) {
                localStorage.setItem('token', response.data.token);
                messageDiv.style.color = 'var(--accent)';
                messageDiv.textContent = 'Login successful! Redirecting...';
                messageDiv.style.display = 'block';

                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            }
        } catch (error) {
            messageDiv.style.color = 'var(--danger)';
            messageDiv.textContent = error.message;
            messageDiv.style.display = 'block';
            loginBtn.disabled = false;
            loginBtn.innerHTML = '<span>Log In</span><i data-lucide="arrow-right" style="width: 18px; height: 18px;"></i>';
            lucide.createIcons();
        }
    });
});
