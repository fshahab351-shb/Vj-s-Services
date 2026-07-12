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

    // SQL query to fetch all pending specialists from pending_specialists table
    $query = "SELECT * FROM pending_specialists";

    // Execute the SQL query on the database using $connect from connection.php
    $process_query = mysqli_query($connect, $query);

    // Check if query was successful
    if($process_query) {

        // Loop through each row and store in array
        $requests = [];
        while($row = mysqli_fetch_assoc($process_query)) {
            $requests[] = $row;
        }

        // Send all pending requests back to React as JSON
       echo json_encode([
    "success"  => true,
    "requests" => $requests,
    "count"    => count($requests)  // added count of pending requests
    ]);

    } else {
        // Send failure response back to React with DB error details
        echo json_encode([
            "success" => false,
            "message" => "Failed to fetch data: " . mysqli_error($connect)
        ]);
    }

?>