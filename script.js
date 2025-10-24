// Elementos del DOM
const authBtn = document.getElementById('authBtn');
const loginModal = document.getElementById('loginModal');
const loginForm = document.getElementById('loginForm');
const closeModal = document.getElementById('closeModal');
const posts = document.querySelectorAll('.post');
const likeBtns = document.querySelectorAll('.likeBtn');
const searchInput = document.getElementById('search');

let loggedIn = false;

// Función de login/logout
authBtn.addEventListener('click', () => {
    if (!loggedIn) {
        loginModal.classList.remove('hidden');
    } else {
        loggedIn = false;
        authBtn.textContent = 'Iniciar sesión';
        alert('Has cerrado sesión');
    }
});

// Cerrar modal
closeModal.addEventListener('click', () => {
    loginModal.classList.add('hidden');
});

// Enviar login (simulado)
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === 'usuario' && pass === '1234') {
        alert(`Bienvenido, ${user}`);
        loggedIn = true;
        authBtn.textContent = 'Cerrar sesión';
        loginModal.classList.add('hidden');
    } else {
        alert('Usuario o contraseña incorrectos');
    }
});

// Funcionalidad de "Me gusta"
likeBtns.forEach(btn => {
    let likeCount = 0;
    btn.addEventListener('click', () => {
        likeCount++;
        btn.textContent = `👍like ${likeCount}`;
    });
});

// Filtro de búsqueda
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    posts.forEach(post => {
        const username = post.dataset.username.toLowerCase();
        const description = post.dataset.description.toLowerCase();
        if (username.includes(query) || description.includes(query)) {
            post.style.display = 'block';
        } else {
            post.style.display = 'none';
        }
    });
});
