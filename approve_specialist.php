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

        // Step A — Fetch this specialist's data from pending_specialists
        $select_query = "SELECT * FROM pending_specialists WHERE id = $id";
        $select_result = mysqli_query($connect, $select_query);

        if($select_result && mysqli_num_rows($select_result) > 0) {

            // Store the row in a variable
            $row = mysqli_fetch_assoc($select_result);

            // Extract each column into its own variable
            $name       = $row['Name'];
            $email      = $row['Email'];
            $password   = $row['Password'];
            $profession = $row['Profession'];
            $address    = $row['Address'];
            $contact    = $row['Contact'];
            $experience = $row['Experience'];

            // Step B — Insert into specialists table
            $insert_query = "INSERT INTO specialists (Name, Emailaddress, Password, Address, Cell, Experience, Profession, Status) 
                             VALUES ('$name', '$email', '$password', '$address', '$contact', '$experience', '$profession', 'Approved')";
            $insert_result = mysqli_query($connect, $insert_query);

            if($insert_result) {

                // Step C — Delete from pending_specialists now that they are approved
                $delete_query = "DELETE FROM pending_specialists WHERE id = $id";
                mysqli_query($connect, $delete_query);

                echo json_encode(["success" => true, "message" => "Specialist approved successfully."]);

            } else {
                echo json_encode(["success" => false, "message" => "Could not insert into specialists. " . mysqli_error($connect)]);
            }

        } else {
            echo json_encode(["success" => false, "message" => "No pending request found with this id."]);
        }

    } else {
        echo json_encode(["success" => false, "message" => "No data was received by the server."]);
    }

?>