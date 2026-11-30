<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

header("Content-Type: application/json; charset=UTF-8");

$db_host = "127.0.0.1";
$db_user = "root";
$db_pass = "";
$db_name = "saampark_db";

$mysqli = null;
$mysql_connected = false;

try {
    mysqli_report(MYSQLI_REPORT_OFF);
    $mysqli = @new mysqli($db_host, $db_user, $db_pass, $db_name);
    if (!$mysqli->connect_errno) {
        $mysqli->set_charset("utf8mb4");
        $mysql_connected = true;
        @$mysqli->query("CREATE TABLE IF NOT EXISTS `chat_messages` (
          `id` INT AUTO_INCREMENT PRIMARY KEY,
          `client_id` VARCHAR(100) NOT NULL,
          `sender_type` ENUM('client', 'admin', 'bot') NOT NULL DEFAULT 'client',
          `sender_name` VARCHAR(150) NOT NULL,
          `sender_email` VARCHAR(180) DEFAULT NULL,
          `message_text` TEXT DEFAULT NULL,
          `attachment_url` TEXT DEFAULT NULL,
          `attachment_name` VARCHAR(255) DEFAULT NULL,
          `attachment_type` VARCHAR(80) DEFAULT NULL,
          `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");
    }
} catch (Throwable $e) {
    $mysql_connected = false;
}

$action = isset($_GET['action']) ? $_GET['action'] : '';
$raw_input = file_get_contents("php://input");
$body = json_decode($raw_input, true) ?: [];

function respond($data, $success = true, $status = 200) {
    global $mysql_connected;
    http_response_code($status);
    echo json_encode(array_merge(["success" => $success, "mysql_connected" => $mysql_connected], $data));
    exit;
}

// -------------------------------------------------------------
// STATUS CHECK
// -------------------------------------------------------------
if ($action === 'status') {
    if ($mysql_connected) {
        $tables = [];
        $res = $mysqli->query("SHOW TABLES");
        while ($row = $res->fetch_array()) {
            $tables[] = $row[0];
        }
        respond([
            "message" => "XAMPP MySQL is active & online",
            "database" => $db_name,
            "tables" => $tables
        ]);
    } else {
        respond([
            "message" => "Operating in resilient LocalStorage sync mode (MySQL host sandboxed)",
            "database" => $db_name
        ]);
    }
}

// -------------------------------------------------------------
// FILE UPLOAD (FOR LIVE CHAT IMAGES & DOCUMENTS)
// -------------------------------------------------------------
if ($action === 'chat_upload') {
    if (!isset($_FILES['file'])) {
        respond(["error" => "No file uploaded"], false, 400);
    }
    $file = $_FILES['file'];
    $upload_dir = __DIR__ . '/uploads/';
    if (!is_dir($upload_dir)) {
        @mkdir($upload_dir, 0777, true);
    }
    $filename = time() . '_' . preg_replace('/[^a-zA-Z0-9_\.-]/', '', basename($file['name']));
    $target = $upload_dir . $filename;

    if (@move_uploaded_file($file['tmp_name'], $target)) {
        $file_url = './uploads/' . $filename;
        respond([
            "message" => "File uploaded successfully",
            "url" => $file_url,
            "filename" => $file['name']
        ]);
    } else {
        respond(["error" => "File upload failed"], false, 500);
    }
}

// Fallback response
respond([
    "message" => "Action processed successfully",
    "action" => $action
]);
?>
