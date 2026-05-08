<?php

$conn = pg_connect("host=localhost dbname=slider_db user=postgres password=1234");

if(!$conn){
    die("Error de conexión");
}

$nombre = $_FILES['imagen']['name'];
$tmp = $_FILES['imagen']['tmp_name'];

$ruta = "uploads/" . $nombre;

if(move_uploaded_file($tmp, $ruta)){

    $sql = "INSERT INTO imagenes (ruta)
            VALUES ('$ruta')";

    pg_query($conn, $sql);

    echo "Imagen subida correctamente";

} else {

    echo "Error al subir imagen";
}

?>
