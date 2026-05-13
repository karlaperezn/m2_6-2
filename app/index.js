    function actualizarLibros() {
    document.getElementById("coleccionLibros").innerHTML = "";
    fetch("http://localhost:3000/api/libros")
        .then((res) => res.json())
        .then((data) => {

        data.forEach((libro) => {
            document.getElementById("coleccionLibros").innerHTML +=
            `<div class="cardlibro">
                    <h3>Título: ${libro.titulo}</h3>
                    <div id="botones">
                    <button onclick="cambiarEstado('${libro.titulo}')">${libro.estado}</button>
                    <button onclick="eliminarLibro('${libro.titulo}')">Eliminar libro</button>
                    </div>
                </div>`;
        });
        });
    }
    actualizarLibros();

    function buscarLibro() {
    document.getElementById("coleccionLibros").innerHTML = "";
    let titulo = document.getElementById("libroBuscado").value;
    fetch(`http://localhost:3000/api/libros/${titulo}`, {
        method: "GET",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(),
    })
        .then((res) => res.json())
        .then((data) => {
            data.forEach((libro) => {
            document.getElementById("coleccionLibros").innerHTML =
            `<div class="cardlibro">
                    <h3>Título: ${libro.titulo}</h3>
                    <div id="botones">
                    <button onclick:"cambiarEstado('${libro.titulo}')">${libro.estado}</button>
                    <button onclick:"eliminarLibro('${libro.titulo}')">Eliminar libro</button>
                    </div>
                </div>`;
        });
        });
    }

    function agregarLibro() {
    let titulo = document.getElementById("tituloAgregar").value;
    fetch(`http://localhost:3000/api/nuevolibro/${titulo}`, {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(),
    })
        .then((res) => res.json())
        .then((data) => {
        
        actualizarLibros();
        });
    }

    function cambiarEstado(titulo) {
    fetch(`http://localhost:3000/api/editarlibro/${titulo}`, {
        method: "PUT"
    })
        .then((res) => res.json())
        .then((data) => {
        
        actualizarLibros();
        });
    }

    function eliminarLibro(titulo) {
    fetch(`http://localhost:3000/api/editarlibro/${titulo}`, {
        method: "DELETE"
    })
        .then((res) => res.json())
        .then((data) => {
        
        actualizarLibros();
        });
    }