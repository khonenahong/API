<?php
// products.php (ฉบับแก้ไข: เชื่อมต่อ MySQL)

header("Access-Control-Allow-Origin: *"); 
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET");

// 1. กำหนดข้อมูลการเชื่อมต่อ
$servername = "localhost";
$username = "root";
$password = ""; // 💡 ถ้าคุณตั้งรหัสผ่าน ต้องใส่รหัสผ่านตรงนี้
$dbname = "organic_shop"; // ⚠️ เปลี่ยนเป็นชื่อฐานข้อมูลของคุณ

// 2. สร้างการเชื่อมต่อ
$conn = new mysqli($servername, $username, $password, $dbname);

// 3. ตรวจสอบการเชื่อมต่อ
if ($conn->connect_error) {
    http_response_code(500); // Internal Server Error
    echo json_encode(["message" => "Connection failed: " . $conn->connect_error]);
    exit();
}

// 4. สร้างคำสั่ง SQL สำหรับดึงข้อมูลสินค้า
// ⚠️ สมมติว่า Table ของคุณชื่อ 'products'
$sql = "SELECT id, name, price, image, badge FROM products";
$result = $conn->query($sql);

$products = [];

// 5. วนลูปเพื่อดึงข้อมูลทีละแถว
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        // 💡 สำคัญ: ข้อมูลที่ดึงมาต้องมี Field ตรงกับ Interface ใน Next.js
        $products[] = [
            'id' => (int)$row['id'], // ตรวจสอบว่าเป็น int
            'name' => $row['name'],
            'price' => $row['price'], // ต้องเป็น String ที่มีหน่วย เช่น "4.99 / kg"
            'image' => $row['image'],
            'badge' => $row['badge']
        ];
    }
}

// 6. ปิดการเชื่อมต่อ
$conn->close();

// 7. ส่งข้อมูล JSON กลับไป
echo json_encode($products);
?>