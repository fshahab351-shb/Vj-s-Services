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

    // Convert JSON string into PHP object so we can access values like $data->Name
    $data = json_decode($rawData);

    // Check that required fields actually arrived from React form
    if(isset($data->Name) && isset($data->Email)) {

        // Store each form field value into a PHP variable
        $name       = $data->Name;
        $email      = $data->Email;
        $profession = $data->Profession;
        $address    = $data->Address;
        $contact    = $data->Contact;
        $experience = $data->Experience;

        // SQL query to insert specialist directly into specialists table (admin add = auto approved)
       $query = "INSERT INTO specialists (Name, Emailaddress, Password, Address, Cell, Experience, Profession, Status) 
          VALUES ('$name', '$email', 'specialist123', '$address', '$contact', '$experience', '$profession', 'Approved')";

        // Execute the SQL query on the database using $connect from connection.php
        $process_query = mysqli_query($connect, $query);

        // Check if insertion was successful
        if($process_query) {
            // Send success response back to React as JSON
            echo json_encode([
                "success" => true,
                "message" => "Specialist added successfully for $name."
            ]);
        } else {
            // Send failure response back to React with DB error details
            echo json_encode([
                "success" => false,
                "message" => "Try again. Database insertion failed: " . mysqli_error($connect)
            ]);
        }

    } else {
        // Send error response if required fields were missing
        echo json_encode([
            "success" => false,
            "message" => "No data was received by the server."
        ]);
    }

?>