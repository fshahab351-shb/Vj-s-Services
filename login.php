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
    if(isset($data->Emailaddress) && isset($data->Password)) {

        $email    = $data->Emailaddress;
        $password = $data->Password;

        // Check hardcoded admin credentials first
        if($email === "admin@vjs.com" && $password === "admin123@.%") {
            echo json_encode([
                "success" => true,
                "role"    => "admin",
                "email"   => $email,
                "message" => "Welcome Admin!"
            ]);
            exit();
        }

        // Check clients table
        $query = "SELECT * FROM clients WHERE Emailaddress='$email' AND Password='$password'";
        $process_query = mysqli_query($connect, $query);

        if(mysqli_num_rows($process_query) > 0) {
            $row = mysqli_fetch_assoc($process_query);
            echo json_encode([
                "success" => true,
                "role"    => "client",
                "email"   => $email,
                "message" => "Welcome $row[Name]!"
            ]);
            exit();
        }

        // Check specialists table
        $query2 = "SELECT * FROM specialists WHERE Emailaddress='$email' AND Password='$password'";
        $process_query2 = mysqli_query($connect, $query2);

        if(mysqli_num_rows($process_query2) > 0) {
            $row2 = mysqli_fetch_assoc($process_query2);
            echo json_encode([
                "success" => true,
                "role"    => "specialist",
                "email"   => $email,
                "name"    => $row2['Name'],  // specialist name
                "id"      => $row2['id'],    // specialist id
                "message" => "Welcome $row2[Name]!"
            ]);
            exit();
        }

        // If nothing matched
        echo json_encode([
            "success" => false,
            "message" => "Invalid email or password."
        ]);

    } else {
        echo json_encode([
            "success" => false,
            "message" => "No data was received by the server."
        ]);
    }

?>