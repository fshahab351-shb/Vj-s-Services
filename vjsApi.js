import axios from "axios";

//  Client Registration — AsClient.jsx
export const register_client = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/client_register.php",
        data
    );
    return response.data;
};

//  Specialist Registration — AsSpecialist.jsx
export const register_specialist = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/specialist_register.php",
        data
    );
    return response.data;
};

//  Add Specialist — Add.jsx
export const add_specialist = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/add_specialist.php",
        data
    );
    return response.data;
};

//  Delete Specialist — Delete.jsx
export const delete_specialist = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/delete_specialist.php",
        data
    );
    return response.data;
};

//  Update Specialist — Update.jsx
export const update_specialist = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/update_specialist.php",
        data
    );
    return response.data;
};

//  Get All Specialists — View.jsx
export const view_specialists = async () => {
    const response = await axios.get(
        "http://localhost/vjs-services-backend/view_specialists.php"
    );
    return response.data;
};

//  Get All Pending Requests — Requests.jsx
export const view_requests = async () => {
    const response = await axios.get(
        "http://localhost/vjs-services-backend/view_requests.php"
    );
    return response.data;
};

//  Approve Specialist — Requests.jsx
export const approve_specialist = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/approve_specialist.php",
        data
    );
    return response.data;
};

//  Reject Specialist — Requests.jsx
export const reject_specialist = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/reject_specialist.php",
        data
    );
    return response.data;
};

//  Login — Hero.jsx
export const login_user = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/login.php",
        data
    );
    return response.data;
};

//  Get Specialists by Profession — ProfessionPage.jsx
export const get_by_profession = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/get_by_profession.php",
        data
    );
    return response.data;
};

//  Create Booking — BookingModal.jsx
export const create_booking = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/create_booking.php",
        data
    );
    return response.data;
};

//  Specialist Dashboard — SpecialistDashboard.jsx
export const specialist_dashboard = async (data) => {
    const response = await axios.post(
        "http://localhost/vjs-services-backend/specialist_dashboard.php",
        data
    );
    return response.data;
};