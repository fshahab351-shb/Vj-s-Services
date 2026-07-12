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

    // Convert JSON string into PHP object
    $data = json_decode($rawData);

    // Check that required field actually arrived from React
    if(isset($data->Profession)) {

        $profession = $data->Profession;

        // SQL query to fetch specialists by profession from specialists table
        $query = "SELECT * FROM specialists WHERE Profession='$profession'";

        // Execute the SQL query
        $process_query = mysqli_query($connect, $query);

        if($process_query) {
            $specialists = [];
            while($row = mysqli_fetch_assoc($process_query)) {
                $specialists[] = $row;
            }
            echo json_encode([
                "success"     => true,
                "specialists" => $specialists
            ]);
        } else {
            echo json_encode([
                "success" => false,
                "message" => "Failed to fetch data: " . mysqli_error($connect)
            ]);
        }

    } else {
        echo json_encode([
            "success" => false,
            "message" => "No profession received by the server."
        ]);
    }

?>