export default async function mostrarHome() {
    const appContainer = document.getElementById("app");
    appContainer.innerHTML = "<h2>Cargando datos...</h2>";

    try {
        // Llamar a la API de Chuck Norris
        const response = await fetch("https://api.chucknorris.io/jokes/search?query=chuck");
        const data = await response.json();

        // La API devuelve un array dentro de "result"
        const chistes = data.result;

        // Limpiar contenedor
        appContainer.innerHTML = "";

        // Recorrer cada chiste y construir la tarjeta
        chistes.forEach((item) => {
            const card = document.createElement("div");
            card.classList.add("app-card");

            card.innerHTML = `
                <img src="${item.icon_url}" alt="Icono API">

                <div class="app-info">
                    <h2>Chiste de Chuck Norris</h2>

                    <p><strong>Texto:</strong> ${item.value}</p>

                    <p><strong>Fecha creación:</strong> ${item.created_at}</p>

                    <p><strong>ID del chiste:</strong> ${item.id}</p>

                    <p><a href="${item.url}" target="_blank">Ver en la API</a></p>
                </div>
            `;

            appContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error al cargar los datos:", error);
        appContainer.innerHTML = "<p>Error al cargar la información 😢</p>";
    }
}
