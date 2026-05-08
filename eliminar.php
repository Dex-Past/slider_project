<?php

$conn = pg_connect("host=localhost dbname=slider_db user=postgres password=1234");

if(!$conn){
    die("Error de conexión");
}

$id = $_GET['id'];

pg_query($conn, "DELETE FROM imagenes WHERE id=$id");

echo "Imagen eliminada";

?>