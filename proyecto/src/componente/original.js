import { db } from '../firebaseConfig.js';
import { collection, addDoc } from 'firebase/firestore';

export default function mostrarOriginal() {

    // Objeto base — datos que guardarás en Firebase
    let app = {
        busqueda: "",
        chiste: ""
    };

    // Contenedor en el index
    const contenedor = document.getElementById("app");
    contenedor.innerHTML = "";

    const form = document.createElement("div");

    const resultado = document.createElement("pre");
    resultado.textContent = JSON.stringify(app, null, 2);

    // 🔎 CAMPO DE BÚSQUEDA
    const pBuscar = document.createElement("p");
    pBuscar.textContent = "Buscar chistes de Chuck Norris:";
    const inputBuscar = document.createElement("input");
    inputBuscar.placeholder = "Escribe una palabra clave";
    inputBuscar.value = app.busqueda;

    form.appendChild(pBuscar);
    form.appendChild(inputBuscar);

    // Botón para consultar la API
    const botonBuscar = document.createElement("button");
    botonBuscar.textContent = "Buscar en API";

    const listaChistes = document.createElement("select");
    listaChistes.style.width = "100%";
    listaChistes.style.marginTop = "10px";

    botonBuscar.onclick = async () => {
        const query = inputBuscar.value.trim();

        if (query === "") {
            alert("Escribe algo para buscar.");
            return;
        }

        const url = `https://api.chucknorris.io/jokes/search?query=${query}`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            // Limpiar select
            listaChistes.innerHTML = "";

            if (data.result.length === 0) {
                alert("No se encontraron chistes");
                return;
            }

            // Llenar select con chistes
            data.result.forEach(joke => {
                const option = document.createElement("option");
                option.value = joke.value;
                option.textContent = joke.value;
                listaChistes.appendChild(option);
            });

            // Actualizar objeto base
            app.busqueda = query;
            app.chiste = data.result[0].value;
            resultado.textContent = JSON.stringify(app, null, 2);

        } catch (error) {
            console.error("Error consultando API:", error);
            alert("Error al buscar chistes.");
        }
    };

    form.appendChild(botonBuscar);
    form.appendChild(listaChistes);

    // Cuando el usuario selecciona un chiste
    listaChistes.onchange = () => {
        app.chiste = listaChistes.value;
        resultado.textContent = JSON.stringify(app, null, 2);
    };

    // 🔘 BOTÓN PARA GUARDAR EN FIREBASE
    const botonGuardar = document.createElement("button");
    botonGuardar.textContent = "Guardar en Firebase";
    botonGuardar.style.marginTop = "15px";

    botonGuardar.onclick = async () => {
        try {
            await addDoc(collection(db, "chistes"), app);
            alert("✅ Chiste guardado correctamente en Firebase!");
        } catch (error) {
            console.error("Error al guardar:", error);
            alert("❌ No se pudo guardar.");
        }
    };

    form.appendChild(botonGuardar);

    contenedor.appendChild(form);
    contenedor.appendChild(resultado);
}
