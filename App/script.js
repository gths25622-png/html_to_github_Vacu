let users = [];
let currentUser = null;
let vaccines = [];

// Navegación
function showLogin() {
    hideAllScreens();
    document.getElementById('login-screen').classList.remove('hidden');
}

function showRegister() {
    hideAllScreens();
    document.getElementById('register-screen').classList.remove('hidden');
}

function showDashboard() {
    hideAllScreens();
    document.getElementById('dashboard-screen').classList.remove('hidden');
    document.getElementById('user-name').innerText = currentUser.email;

    let userVaccines = vaccines.filter(v => v.user === currentUser.email);
    document.getElementById('first-action').style.display = userVaccines.length === 0 ? 'block' : 'none';

    updateDashboard();
}

function showAddVaccine() {
    hideAllScreens();
    document.getElementById('add-vaccine-screen').classList.remove('hidden');
}

function showHistory() {
    hideAllScreens();
    document.getElementById('history-screen').classList.remove('hidden');
    updateHistory();
}

function showProfile() {
    hideAllScreens();
    document.getElementById('profile-screen').classList.remove('hidden');
}

function hideAllScreens() {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
}

// Registro e inicio de sesión
function registerUser() {
    let email = document.getElementById('reg-email').value;
    let pass = document.getElementById('reg-pass').value;
    if(!email || !pass) { alert("Completa todos los campos"); return; }
    users.push({email, pass});
    alert('Registro exitoso');
    showLogin();
}

function loginUser() {
    let email = document.getElementById('login-email').value;
    let pass = document.getElementById('login-pass').value;
    let user = users.find(u => u.email === email && u.pass === pass);
    if(user){
        currentUser = user;
        showDashboard();
    } else {
        alert('Usuario o contraseña incorrectos');
    }
}

// Perfil
function updateProfile() {
    let newName = document.getElementById('edit-username').value;
    if(newName) currentUser.email = newName;
    alert('Perfil actualizado');
    showDashboard();
}

function logoutUser() {
    currentUser = null;
    hideAllScreens();
    document.getElementById('welcome-screen').classList.remove('hidden');
}

// Vacunas
function addVaccine() {
    let animal = document.getElementById('animal-name').value;
    let vaccine = document.getElementById('vaccine-name').value;
    let date = document.getElementById('vaccine-date').value;

    if(!animal || !vaccine || !date) {
        alert('Por favor completa todos los campos');
        return;
    }

    vaccines.push({user: currentUser.email, animal, vaccine, date});
    alert('Vacuna registrada');
    showDashboard();
}

function updateDashboard() {
    let userVaccines = vaccines.filter(v => v.user === currentUser.email);
    document.getElementById('vaccine-count').innerText = userVaccines.length;
    document.getElementById('next-dose').innerText = userVaccines.length > 0 ? userVaccines[userVaccines.length-1].date : '-';
}

function updateHistory() {
    let userVaccines = vaccines.filter(v => v.user === currentUser.email);
    let list = document.getElementById('vaccine-history');
    list.innerHTML = '';
    userVaccines.forEach(v => {
        let li = document.createElement('li');
        li.innerHTML = `<strong>${v.animal}</strong> - ${v.vaccine} - ${v.date}`;
        list.appendChild(li);
    });
}

// Inicial
hideAllScreens();
document.getElementById('welcome-screen').classList.remove('hidden');