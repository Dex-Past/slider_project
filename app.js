function mostrarSubida(){
    document.getElementById("contenido").innerHTML = `
    <form id="formImagen" class="card p-4 bg-secondary">
        <input type="file" name="imagen" class="form-control mb-3" required>
        <button type="submit" class="btn btn-primary">Subir Imagen</button>
    </form>
    `;

    document.getElementById("formImagen").addEventListener("submit", function(e){
        e.preventDefault();

        let formData = new FormData(this);

        fetch("upload.php", {
            method: "POST",
            body: formData
        })
        .then(res => res.text())
        .then(data => {
            alert(data);
            this.reset();
        });
    });
}

let imagenes = [];
let index = 0;

function mostrarSlider(){
    var xhr = new XMLHttpRequest();

    xhr.open("GET", "imagenes.php", true);

    xhr.onreadystatechange = function(){
        if(xhr.readyState === 4 && xhr.status === 200){
            
            var data = JSON.parse(xhr.responseText);

            imagenes = data;
            index = 0;

            renderSlider();
        }
    };

    xhr.send();
}

function renderSlider(){
    if(imagenes.length === 0){
        document.getElementById("contenido").innerHTML = "No hay imágenes";
        return;
    }

    document.getElementById("contenido").innerHTML = `
        <div class="d-flex justify-content-center align-items-center gap-3">

            <button class="btn btn-light" onclick="anterior()">⬅</button>

            <div class="card p-3 bg-secondary text-white text-center">
                <p id="contador"></p>

                <img id="imagenSlider" class="img-fluid rounded" style="max-width:400px;"><br>

                

                <button id="btnEliminar" class="btn btn-danger mt-2">Eliminar</button>
            </div>

            <button class="btn btn-light" onclick="siguiente()">➡</button>

        </div>
    `;

    actualizarImagen(); // 👈 ahora sí funciona
}

function actualizarImagen(){
    let img = imagenes[index];

    document.getElementById("imagenSlider").src = img.ruta;
    
    document.getElementById("contador").textContent = `Imagen ${index + 1} de ${imagenes.length}`;

    document.getElementById("btnEliminar").onclick = function(){
        eliminarImagen(img.id);
    };
}

function siguiente(){
    index++;

    if(index >= imagenes.length){
        index = 0;
    }

    actualizarImagen(); // 👈 YA NO renderSlider
}

function anterior(){
    index--;

    if(index < 0){
        index = imagenes.length - 1;
    }

    actualizarImagen(); // 👈 YA NO renderSlider
}

function eliminarImagen(id){
    fetch("eliminar.php?id=" + id)
    .then(res => res.text())
    .then(data => {
        alert(data);
        mostrarSlider();
    });
}

document.addEventListener("keydown", function(e){
    if(e.key === "ArrowRight"){
        siguiente();
    }

    if(e.key === "ArrowLeft"){
        anterior();
    }
});