const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = data.user.role === 'admin' ? 'admin.html' : 'dashboard.html';
      } else {
        alert(data.message || 'Kirishda xatolik yuz berdi');
      }
    } catch (err) {
      alert('Server bilan bog‘lanib bo‘lmadi. Backend yoqilganini tekshiring.');
    }
  });
}

const registerForm = document.getElementById('register-form');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();

      if (res.ok) {
        alert(data.message || 'Muvaffaqiyatli ro‘yxatdan o‘tdingiz');
        window.location.href = 'login.html';
      } else {
        alert(data.message || 'Ro‘yxatdan o‘tishda xatolik');
      }
    } catch (err) {
      alert('Server bilan bog‘lanib bo‘lmadi. Backend yoqilganini tekshiring.');
    }
  });
}