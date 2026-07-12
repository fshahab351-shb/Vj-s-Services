<?php

    // CORS Headers — Allow React (localhost:5173) to communicate with PHP (localhost:8080)
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");

    // Handle browser's test request (OPTIONS) before actual data is sent
    if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
        http_response_code(200);
        exit();
    }

    // Include connection.php to get access to $connect (database connection)
    include("connection.php");

    // Read JSON data sent by Axios from React
    $rawData = file_get_contents("php://input");

    // Convert JSON string into PHP object so we can access values like $data->id
    $data = json_decode($rawData);

    // Check that id arrived from React
    if(isset($data->id)) {

        $id = $data->id;

        // Delete from pending_specialists — specialist is rejected
        $query = "DELETE FROM pending_specialists WHERE id = $id";
        $process_query = mysqli_query($connect, $query);

        if($process_query) {
            echo json_encode(["success" => true, "message" => "Specialist rejected successfully."]);
        } else {
            echo json_encode(["success" => false, "message" => "Could not reject specialist. " . mysqli_error($connect)]);
        }

    } else {
        echo json_encode(["success" => false, "message" => "No data was received by the server."]);
    }

?>