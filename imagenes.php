<?php

$conn = pg_connect("host=localhost dbname=slider_db user=postgres password=1234");

if(!$conn){
    die("Error de conexión");
}

$result = pg_query($conn, "SELECT * FROM imagenes");

$datos = [];

while($row = pg_fetch_assoc($result)){
    $datos[] = $row;
}

echo json_encode($datos);

?>