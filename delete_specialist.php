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

    // Check that required field actually arrived from React
    if(isset($data->id)) {

        // Store the id value into a PHP variable
        $id = $data->id;

        // SQL query to delete specialist from specialists table
        $query = "DELETE FROM specialists WHERE id='$id'";

        // Execute the SQL query on the database using $connect from connection.php
        $process_query = mysqli_query($connect, $query);

        // Check if deletion was successful
        if($process_query) {
            // Send success response back to React as JSON
            echo json_encode([
                "success" => true,
                "message" => "Specialist deleted successfully."
            ]);
        } else {
            // Send failure response back to React with DB error details
            echo json_encode([
                "success" => false,
                "message" => "Try again. Database deletion failed: " . mysqli_error($connect)
            ]);
        }

    } else {
        // Send error response if required field was missing
        echo json_encode([
            "success" => false,
            "message" => "No data was received by the server."
        ]);
    }

?>