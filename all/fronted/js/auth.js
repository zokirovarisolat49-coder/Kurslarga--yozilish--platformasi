
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async e => {
        e.preventDefault();

        const result = await api("/api/auth/register", {
            method: "POST",
            body: JSON.stringify({
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                password: document.getElementById("password").value
            })
        });

        alert(result.data.message);

        if (result.ok) {
            location.href = "login.html";
        }
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async e => {
        e.preventDefault();

        const result = await api("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({
                email: document.getElementById("email").value,
                password: document.getElementById("password").value
            })
        });

        if (result.ok) {
            localStorage.setItem("token", result.data.token);
            localStorage.setItem("user", JSON.stringify(result.data.user));

            if (result.data.user.role === "admin") {
                location.href = "admin.html";
            } else {
                location.href = "dashboard.html";
            }
        } else {
            alert(result.data.message);
        }
    });
}
