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

    // Check that required fields actually arrived from React form
    if(isset($data->client_name) && isset($data->client_email) && isset($data->date)) {

        // Store each form field value into a PHP variable
        $client_name     = $data->client_name;
        $client_email    = $data->client_email;
        $client_phone    = $data->client_phone;
        $specialist_id   = $data->specialist_id;
        $specialist_name = $data->specialist_name;
        $profession      = $data->profession;
        $date            = $data->date;
        $slot            = $data->slot;
        $problem         = $data->problem;
        $status          = "pending";  // default status

        // SQL query to insert booking into bookings table
        $query = "INSERT INTO bookings (client_name, client_email, client_phone, specialist_id, specialist_name, profession, date, slot, problem, status)
                  VALUES ('$client_name', '$client_email', '$client_phone', '$specialist_id', '$specialist_name', '$profession', '$date', '$slot', '$problem', '$status')";

        // Execute the SQL query
        $process_query = mysqli_query($connect, $query);

        // Check if insertion was successful
        if($process_query) {
            echo json_encode([
                "success" => true,
                "message" => "Booking confirmed successfully!"
            ]);
        } else {
            echo json_encode([
                "success" => false,
                "message" => "Try again. Database insertion failed: " . mysqli_error($connect)
            ]);
        }

    } else {
        echo json_encode([
            "success" => false,
            "message" => "No data was received by the server."
        ]);
    }

?>