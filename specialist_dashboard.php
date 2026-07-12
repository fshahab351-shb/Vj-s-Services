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

    // Check which action React is requesting
    if(isset($data->action)) {

        // ── Action 1: Fetch bookings by specialist id ──
        if($data->action === "get") {

            $specialist_id = $data->specialist_id;

            // SQL query to fetch all bookings for this specialist
            $query = "SELECT * FROM bookings WHERE specialist_id='$specialist_id'";
            $process_query = mysqli_query($connect, $query);

            if($process_query) {
                $bookings = [];
                while($row = mysqli_fetch_assoc($process_query)) {
                    $bookings[] = $row;
                }
                echo json_encode([
                    "success"  => true,
                    "bookings" => $bookings
                ]);
            } else {
                echo json_encode([
                    "success" => false,
                    "message" => "Failed to fetch bookings: " . mysqli_error($connect)
                ]);
            }
        }

        // ── Action 2: Update booking status (accept or reject) ──
        else if($data->action === "update") {

            $booking_id = $data->booking_id;
            $status     = $data->status;  // "accepted" or "rejected"

            // SQL query to update booking status
            $query = "UPDATE bookings SET status='$status' WHERE id='$booking_id'";
            $process_query = mysqli_query($connect, $query);

            if($process_query) {
                echo json_encode([
                    "success" => true,
                    "message" => "Booking $status successfully."
                ]);
            } else {
                echo json_encode([
                    "success" => false,
                    "message" => "Failed to update booking: " . mysqli_error($connect)
                ]);
            }
        }

        else {
            echo json_encode([
                "success" => false,
                "message" => "Invalid action."
            ]);
        }

    } else {
        echo json_encode([
            "success" => false,
            "message" => "No action received by the server."
        ]);
    }

?>