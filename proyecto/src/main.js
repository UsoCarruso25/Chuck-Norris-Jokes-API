import "./style.css";

import mostrarRegistro from "./componente/registro.js";
import mostrarLogin from "./componente/login.js";
import mostrarOriginal from "./componente/original.js";
import mostrarHome from "./componente/home.js";
import mostrarLogout from "./componente/logout.js";



import { auth } from './firebaseConfig.js';
import { onAuthStateChanged } from 'firebase/auth';

onAuthStateChanged(auth, (user) => {

    const menu = document.getElementById("menu");

    if (user) {
        // Si el usuario está autenticado
        menu.innerHTML = `
            <nav>
                <button id="menuHome">Home</button>
                <button id="menuOriginal">Original</button>
                <button id="menuLogout">Logout</button>
            </nav>
        `;

        document.getElementById("menuHome").addEventListener("click", mostrarHome);
        document.getElementById("menuOriginal").addEventListener("click", mostrarOriginal);
        document.getElementById("menuLogout").addEventListener("click", mostrarLogout);

        mostrarHome();

    } else {
        // Si NO está autenticado
        menu.innerHTML = `
            <nav>
                <button id="menuLogin">Login</button>
                <button id="menuRegistro">Registro</button>
            </nav>
        `;

        document.getElementById("menuLogin").addEventListener("click", mostrarLogin);
        document.getElementById("menuRegistro").addEventListener("click", mostrarRegistro);

        mostrarLogin();
    }
});


