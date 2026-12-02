
const API_URL = "http://localhost:3000";

function getToken() {
    return localStorage.getItem("token");
}

function getUser() {
    try {
        return JSON.parse(localStorage.getItem("user"));
    } catch {
        return null;
    }
}

async function api(path, options = {}) {
    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    if (getToken()) {
        headers.Authorization = "Bearer " + getToken();
    }

    try {
        const response = await fetch(API_URL + path, {
            ...options,
            headers
        });

        const data = await response.json();
        return { ok: response.ok, data };
    } catch (error) {
        return {
            ok: false,
            data: { message: "Server bilan aloqa yo‘q!" }
        };
    }
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    location.href = "login.html";
}
