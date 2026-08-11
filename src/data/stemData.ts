import { TeamMember, STEMProject, BOMItem, MilestoneItem } from '../types';

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'm1',
    name: 'Nguyễn Nhật Hào',
    class: 'Lớp 8A2',
    roleVi: 'Trưởng nhóm - Lập trình hệ thống AI SMART CONTROL & YOLO',
    roleEn: 'Team Leader - AI SMART CONTROL & YOLO System Developer',
    avatar: '',
  },
  {
    id: 'm2',
    name: 'Nguyễn Phương Vy',
    class: 'Lớp 8A2',
    roleVi: 'Phó nhóm - Nghiên cứu tổng quan & Báo cáo thuyết minh',
    roleEn: 'Vice Leader - Overview Research & Documentation',
    avatar: '',
  },
  {
    id: 'm3',
    name: 'Trần Ngọc Thảo Hạnh',
    class: 'Lớp 8A2',
    roleVi: 'Thành viên - Ý tưởng mô hình & Thiết kế vỏ hộp Mica AI-CONTROL',
    roleEn: 'Member - Model Concepts & Acrylic Box Hardware Design',
    avatar: '',
  },
  {
    id: 'm4',
    name: 'Huỳnh Minh Quân',
    class: 'Lớp 7A4',
    roleVi: 'Thành viên - Lắp ráp linh kiện Arduino UNO, PCA9685 & Relay',
    roleEn: 'Member - Assembly of Arduino UNO, PCA9685 & Relay Hardware',
    avatar: '',
  },
];

export const STEM_PROJECTS: STEMProject[] = [
  {
    id: 'proj1',
    titleVi: 'Hệ Thống Mở Cửa Tự Động Khi Phát Hiện Người',
    titleEn: 'AI Smart Door Opening on Person Detection',
    category: 'An ninh & Tiện ích',
    icon: 'DoorClosed',
    targetClass: 'person',
    descriptionVi: 'Camera máy tính quét AI YOLO. Khi phát hiện học sinh/người đến gần, phần mềm gửi lệnh qua COM mở cửa (Góc Servo 90°) và tự đóng sau 3 giây.',
    descriptionEn: 'YOLO scans for persons. When detected, sends serial command to rotate Servo to 90 degrees and auto-closes after 3 seconds.',
    hardwareNeeded: ['Arduino UNO R3', 'PCA9685 Servo Driver', 'Servo SG92R', 'Cáp USB Type-B', 'Bộ khung mô hình cửa'],
    stepsVi: [
      'Bước 1: Kết nối Arduino UNO với mạch điều khiển Servo PCA9685 qua giao tiếp I2C (SDA -> A4, SCL -> A5).',
      'Bước 2: Cắm Servo SG92R vào kênh 0 trên PCA9685, gắn cần gạt vào chốt cửa.',
      'Bước 3: Chọn đối tượng "person" (người) trên ứng dụng AI Smart Control và đặt góc quay 90°.',
      'Bước 4: Thử đi vào vùng camera, cửa tự động mở và tự đóng lại khi đi khỏi.'
    ],
    stepsEn: [
      'Step 1: Connect Arduino to PCA9685 via I2C.',
      'Step 2: Connect Servo SG92R to Channel 0.',
      'Step 3: Select "person" class in AI Smart Control.',
      'Step 4: Test walking into camera field of view.'
    ],
    arduinoSnippet: `// DU AN 1: HE THONG MO CUA TU DONG AI
#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

Adafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver();

void setup() {
  Serial.begin(115200);
  pwm.begin();
  pwm.setPWMFreq(50); // Servo frequency 50Hz
  setServoAngle(0, 0); // Open position default
  Serial.println("AI Door System Ready");
}

void loop() {
  if (Serial.available() > 0) {
    String cmd = Serial.readStringUntil('\\n');
    cmd.trim();
    if (cmd == "PERSON_DETECTED") {
      setServoAngle(0, 90); // Rotate to 90 degrees
      delay(3000);
      setServoAngle(0, 0);  // Close door
    }
  }
}

void setServoAngle(uint8_t num, double angle) {
  uint16_t pulse = map(angle, 0, 180, 150, 600);
  pwm.setPWM(num, 0, pulse);
}`,
  },
  {
    id: 'proj2',
    titleVi: 'Thùng Rác Phân Loại Tự Động Rác Tái Chế / Kim Loại',
    titleEn: 'AI Smart Waste Classifier',
    category: 'Môi trường',
    icon: 'Trash2',
    targetClass: 'bottle',
    descriptionVi: 'AI phân loại chai nhựa (bottle), lon nước (can) hoặc cốc (cup). Khi thả rác vào, gạt Servo chuyển góc đẩy rác vào đúng ngăn tương ứng.',
    descriptionEn: 'AI classifies plastic bottles and cans, directing waste into separate recycling compartments using dual Servos.',
    hardwareNeeded: ['Arduino UNO', 'PCA9685', '2x Servo SG92R', 'Khung thùng rác 2 ngăn Mica', 'Adapter 12V 2A'],
    stepsVi: [
      'Bước 1: Lắp ráp khung thùng rác 2 ngăn với 2 nắp gạt độc lập.',
      'Bước 2: Đấu nối Servo Nắp A vào Kênh 0 và Servo Nắp B vào Kênh 1 của mạch PCA9685.',
      'Bước 3: Đặt quy tắc AI: Nếu phát hiện "bottle" -> Mở nắp Tái Chế; phát hiện "metal" -> Mở nắp Kim Loại.',
      'Bước 4: Đưa chai nhựa trước camera để kiểm tra góc gạt tự động.'
    ],
    stepsEn: [
      'Step 1: Assemble dual-compartment bin chassis.',
      'Step 2: Connect Servos to Channel 0 and Channel 1.',
      'Step 3: Define classification rules in software.',
      'Step 4: Test with plastic bottle sample.'
    ],
    arduinoSnippet: `// DU AN 2: THUNG RAC PHAN LOAI
#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

Adafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver();

void setup() {
  Serial.begin(115200);
  pwm.begin();
  pwm.setPWMFreq(50);
}

void loop() {
  if (Serial.available()) {
    String data = Serial.readStringUntil('\\n');
    data.trim();
    if (data == "BOTTLE") {
      pwm.setPWM(0, 0, 400); // Mo ngan chai nhua
      delay(2000);
      pwm.setPWM(0, 0, 150);
    } else if (data == "CAN") {
      pwm.setPWM(1, 0, 400); // Mo ngan lon kim loai
      delay(2000);
      pwm.setPWM(1, 0, 150);
    }
  }
}`,
  },
  {
    id: 'proj3',
    titleVi: 'Cảnh Báo Đeo Khẩu Trang / Bảo Hộ Lao Động',
    titleEn: 'AI Safety Gear & Mask Compliance Alarm',
    category: 'An toàn học đường',
    icon: 'ShieldAlert',
    targetClass: 'no-mask',
    descriptionVi: 'Nhận diện học sinh không đeo khẩu trang hoặc vi phạm bảo hộ. Hệ thống kích hoạt Module Relay đóng Còi còi hú / Đèn LED cảnh báo.',
    descriptionEn: 'Detects lack of safety gear or masks, activating Relay-connected alarm sirens and warning strobes.',
    hardwareNeeded: ['Arduino UNO', 'Module Relay 4 Kênh', 'Còi Báo Động 12V', 'Đèn Chớp LED', 'Nguồn 12V'],
    stepsVi: [
      'Bước 1: Kết nối Chân IN1 của Module Relay vào Chân Digital D2 trên Arduino UNO.',
      'Bước 2: Cấp nguồn 12V qua tiếp điểm Relay để điều khiển Còi báo động.',
      'Bước 3: Cấu hình AI Smart Control phát hiện "no-mask" (không khẩu trang) -> Kích hoạt Relay D2 HIGH.',
      'Bước 4: Kiểm tra phản ứng còi báo khi giơ khuôn mặt không khẩu trang.'
    ],
    stepsEn: [
      'Step 1: Connect Relay IN1 to Digital Pin D2.',
      'Step 2: Connect 12V Siren through Relay contacts.',
      'Step 3: Set trigger rule for "no-mask" state.',
      'Step 4: Verify alarm function on violation.'
    ],
    arduinoSnippet: `// DU AN 3: CANH BAO KHONG KHAY TRANG
const int RELAY_PIN = 2;

void setup() {
  Serial.begin(115200);
  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, LOW); // Relay OFF
}

void loop() {
  if (Serial.available()) {
    String state = Serial.readStringUntil('\\n');
    state.trim();
    if (state == "ALARM_ON") {
      digitalWrite(RELAY_PIN, HIGH); // Bat coi
    } else if (state == "ALARM_OFF") {
      digitalWrite(RELAY_PIN, LOW);  // Tat coi
    }
  }
}`,
  },
  {
    id: 'proj4',
    titleVi: 'Hệ Thống Đếm Học Sinh Tự Động Vào Lớp',
    titleEn: 'AI Automated Classroom Headcount System',
    category: 'Quản lý trường học',
    icon: 'Users',
    targetClass: 'person',
    descriptionVi: 'Đếm chính xác số lượng học sinh bước qua cửa phòng học, hiển thị số đếm thời gian thực và tự động bật đèn phòng (Relay D4) khi số người > 0.',
    descriptionEn: 'Counts students entering the classroom and automatically turns on lights via Relay when headcount > 0.',
    hardwareNeeded: ['Arduino UNO', 'Module Relay 5V', 'Đèn LED Chiếu Sáng 220V/12V', 'Cáp USB Serial'],
    stepsVi: [
      'Bước 1: Nối Chân IN2 Relay vào Chân D4 Arduino.',
      'Bước 2: Đặt camera hướng vào cửa lớp học.',
      'Bước 3: Thiết lập ngưỡng đếm: Khi số lượng người > 0 -> Relay D4 BẬT (Đèn sáng); Khi số người = 0 -> TẮT.',
      'Bước 4: Giám sát số học sinh hiển thị trên giao diện AI Smart Control.'
    ],
    stepsEn: [
      'Step 1: Connect Relay IN2 to Pin D4.',
      'Step 2: Aim camera at classroom entrance.',
      'Step 3: Define headcount logic in app.',
      'Step 4: Monitor live count in real-time.'
    ],
    arduinoSnippet: `// DU AN 4: DEM HOC SINH & TU DONG BAT DEN
const int LIGHT_RELAY = 4;

void setup() {
  Serial.begin(115200);
  pinMode(LIGHT_RELAY, OUTPUT);
  digitalWrite(LIGHT_RELAY, LOW);
}

void loop() {
  if (Serial.available()) {
    int count = Serial.parseInt();
    if (count > 0) {
      digitalWrite(LIGHT_RELAY, HIGH); // Bat den
    } else {
      digitalWrite(LIGHT_RELAY, LOW);  // Tat den tiet kiem dien
    }
  }
}`,
  },
  {
    id: 'proj5',
    titleVi: 'Phân Loại Nông Sản (Quả Cam, Quả Táo, Củ Cà Rốt)',
    titleEn: 'AI Fruit & Agricultural Produce Sorting Conveyor',
    category: 'Nông nghiệp thông minh',
    icon: 'Boxes',
    targetClass: 'apple',
    descriptionVi: 'Mô hình băng chuyền nông sản. AI nhận diện quả táo/cam hư hại hoặc phân loại kích thước, điều khiển cần gạt Servo gạt trái/phải.',
    descriptionEn: 'Conveyor sorting system distinguishing fruit types and pushing items into distinct collection bins using PCA9685 servos.',
    hardwareNeeded: ['Arduino UNO', 'PCA9685', '2x Servo SG92R', 'Mô hình băng chuyền mini', 'Adapter 12V'],
    stepsVi: [
      'Bước 1: Đặt băng chuyền chạy liên tục.',
      'Bước 2: Gắn Servo gạt quả 1 ở Kênh 2 và Servo gạt quả 2 ở Kênh 3 trên PCA9685.',
      'Bước 3: Cấu hình AI: "apple" -> Gạt Kênh 2 góc 45°; "orange" -> Gạt Kênh 3 góc 135°.',
      'Bước 4: Cho trái cây chạy qua camera để quan sát phản xạ gạt chính xác.'
    ],
    stepsEn: [
      'Step 1: Set up mini conveyor belt.',
      'Step 2: Connect sorter servos to PCA9685 channels 2 and 3.',
      'Step 3: Map fruit classes to servo angles.',
      'Step 4: Pass test fruits through camera zone.'
    ],
    arduinoSnippet: `// DU AN 5: PHAN LOAI NONG SAN
#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

Adafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver();

void setup() {
  Serial.begin(115200);
  pwm.begin();
  pwm.setPWMFreq(50);
}

void loop() {
  if (Serial.available()) {
    String fruit = Serial.readStringUntil('\\n');
    fruit.trim();
    if (fruit == "APPLE") {
      pwm.setPWM(2, 0, 350); // Gat qua tao
      delay(1500);
      pwm.setPWM(2, 0, 150);
    } else if (fruit == "ORANGE") {
      pwm.setPWM(3, 0, 500); // Gat qua cam
      delay(1500);
      pwm.setPWM(3, 0, 150);
    }
  }
}`,
  },
  {
    id: 'proj6',
    titleVi: 'Bãi Xe Thông Minh Nhận Diện Biển Số & Phương Tiện',
    titleEn: 'AI Smart Parking & Vehicle Detection Barrier',
    category: 'Đô thị thông minh',
    icon: 'Car',
    targetClass: 'car',
    descriptionVi: 'AI nhận diện Ô tô (car), Xe máy (motorcycle) hoặc Xe đạp (bicycle). Mở thanh chắn Servo Barie và bật Đèn xanh báo chỗ trống.',
    descriptionEn: 'Detects incoming vehicles, automatically raises the parking barrier servo, and signals spot availability.',
    hardwareNeeded: ['Arduino UNO', 'PCA9685', 'Servo SG92R (Barie)', 'Module Relay (Đèn xanh/đỏ)'],
    stepsVi: [
      'Bước 1: Lắp ráp thanh chắn Barie vào trục Servo SG92R.',
      'Bước 2: Cắm Servo vào Kênh 0 PCA9685; Đèn báo nối vào Relay D7.',
      'Bước 3: Chọn đối tượng "car" hoặc "bus" làm điều kiện mở Barie.',
      'Bước 4: Thử đưa mô hình xe trước camera, Barie nâng 90° và đèn xanh sáng.'
    ],
    stepsEn: [
      'Step 1: Mount barrier arm onto Servo shaft.',
      'Step 2: Connect Servo to PCA9685 Channel 0 and Traffic light to Relay D7.',
      'Step 3: Map vehicle classes to barrier trigger.',
      'Step 4: Test vehicle approach simulation.'
    ],
    arduinoSnippet: `// DU AN 6: BAI XE THONG MINH
#include <Wire.h>
#include <Adafruit_PWMServoDriver.h>

Adafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver();
const int GREEN_LIGHT = 7;

void setup() {
  Serial.begin(115200);
  pinMode(GREEN_LIGHT, OUTPUT);
  pwm.begin();
  pwm.setPWMFreq(50);
}

void loop() {
  if (Serial.available()) {
    String event = Serial.readStringUntil('\\n');
    event.trim();
    if (event == "CAR_ENTER") {
      digitalWrite(GREEN_LIGHT, HIGH);
      pwm.setPWM(0, 0, 450); // Nang Barie
      delay(4000);
      pwm.setPWM(0, 0, 150); // Ha Barie
      digitalWrite(GREEN_LIGHT, LOW);
    }
  }
}`,
  },
];

export const BOM_ITEMS: BOMItem[] = [
  {
    id: 'bom1',
    nameVi: 'Mạch Vi Điều Khiển Arduino UNO R3 (Chíp cắm/dán)',
    nameEn: 'Arduino UNO R3 Microcontroller Board',
    purposeVi: 'Nội dung nhận tín hiệu Serial USB từ phần mềm AI và xuất lệnh I2C / Digital',
    purposeEn: 'Receives Serial commands from AI software and outputs I2C/Digital control signals',
    quantity: 1,
    unit: 'Mạch',
    priceVND: 95000,
    category: 'main',
    buyLink: 'https://linhkiendientu.com/arduino-uno-r3',
  },
  {
    id: 'bom2',
    nameVi: 'Mạch Điều Khiển 16 Kênh Servo PCA9685 (I2C)',
    nameEn: 'PCA9685 16-Channel 12-bit PWM Servo Driver',
    purposeVi: 'Mở rộng điều khiển đến 16 Động cơ Servo độc lập qua giao tiếp 2 dây I2C',
    purposeEn: 'Expands PWM output to control up to 16 independent Servos via I2C',
    quantity: 1,
    unit: 'Mạch',
    priceVND: 65000,
    category: 'actuator',
    buyLink: 'https://linhkiendientu.com/pca9685',
  },
  {
    id: 'bom3',
    nameVi: 'Động Cơ Servo SG92R / SG90 (Bánh răng kim loại/nhựa)',
    nameEn: 'Micro Servo Motor SG92R 9g',
    purposeVi: 'Thực thi các chuyển động gạt, mở cửa, nâng barie góc 0 - 180 độ',
    purposeEn: 'Executes rotational positioning for doors, barriers, and sorters',
    quantity: 4,
    unit: 'Cái',
    priceVND: 100000, // 25.000 x 4
    category: 'actuator',
    buyLink: 'https://linhkiendientu.com/servo-sg92r',
  },
  {
    id: 'bom4',
    nameVi: 'Module Relay 4 Kênh Opto Cách Ly 5V',
    nameEn: '4-Channel 5V Relay Module with Optocoupler',
    purposeVi: 'Đóng ngắt các thiết bị điện công suất lớn (Đèn, Còi báo động, Quạt, Máy bơm)',
    purposeEn: 'Switches high-power AC/DC loads (Lights, Sirens, Fans, Pumps)',
    quantity: 1,
    unit: 'Module',
    priceVND: 45000,
    category: 'actuator',
    buyLink: 'https://linhkiendientu.com/relay-4-kenh',
  },
  {
    id: 'bom5',
    nameVi: 'Mạch Hạ Áp Nguồn LM2596 DC-DC (3A)',
    nameEn: 'LM2596 DC-DC Buck Converter Step-Down Module',
    purposeVi: 'Hạ áp từ 12V xuống 5V ổn định cấp nguồn riêng cho dàn Servo tránh sụt áp',
    purposeEn: 'Steps down 12V to stable 5V power supply dedicated for Servos',
    quantity: 1,
    unit: 'Mạch',
    priceVND: 22000,
    category: 'power',
    buyLink: 'https://linhkiendientu.com/lm2596',
  },
  {
    id: 'bom6',
    nameVi: 'Bộ Nguồn Adapter 12V 2A DC5.5mm',
    nameEn: '12V 2A DC Power Adapter',
    purposeVi: 'Cấp điện nguồn chính toàn bộ hệ thống mạch AI Control',
    purposeEn: 'Main DC power supply for the entire AI Control board system',
    quantity: 1,
    unit: 'Cái',
    priceVND: 55000,
    category: 'power',
    buyLink: 'https://linhkiendientu.com/adapter-12v-2a',
  },
  {
    id: 'bom7',
    nameVi: 'Cáp Kết Nối USB Type-B Cho Arduino UNO (1.5m)',
    nameEn: 'USB Type-A to Type-B Data Cable 1.5m',
    purposeVi: 'Truyền dữ liệu lệnh Serial 115200 baud từ máy tính sang Arduino',
    purposeEn: 'High-speed Serial data transmission between PC and Arduino',
    quantity: 1,
    unit: 'Sợi',
    priceVND: 18000,
    category: 'power',
    buyLink: 'https://linhkiendientu.com/cap-usb-arduino',
  },
  {
    id: 'bom8',
    nameVi: 'Bộ Dây Nối Cắm Mạch Breadboard / Dupont (Đực-Cái, Cái-Cái)',
    nameEn: 'Dupont Jumper Wires Wire Cable Set',
    purposeVi: 'Đấu nối tín hiệu giữa Arduino, PCA9685, Relay và cảm biến',
    purposeEn: 'Signal interconnection between Arduino, PCA9685, Relay and sensors',
    quantity: 1,
    unit: 'Tép (40 sợi)',
    priceVND: 25000,
    category: 'power',
    buyLink: 'https://linhkiendientu.com/day-dupont',
  },
  {
    id: 'bom9',
    nameVi: 'Khung Vỏ Hộp Bảo Vệ Mạch Bằng Nhựa Mica Trong Suốt (Đột Laser)',
    nameEn: 'Laser-Cut Acrylic Enclosure Case',
    purposeVi: 'Bảo vệ an toàn linh kiện điện tử, tăng tính thẩm mỹ đồ dùng học tập',
    purposeEn: 'Protects electronic components and enhances educational kit aesthetics',
    quantity: 1,
    unit: 'Bộ',
    priceVND: 85000,
    category: 'structure',
    buyLink: 'Chế tạo tại xưởng STEM trường',
  },
  {
    id: 'bom10',
    nameVi: 'Công Tắc Bập Bấp On/Off + Cọc Nguồn Tròn DC',
    nameEn: 'Rocker Power Switch + DC Power Jack Connector',
    purposeVi: 'Bật/Tắt nguồn tổng an toàn cho người sử dụng',
    purposeEn: 'Main safety power switch and DC jack socket',
    quantity: 1,
    unit: 'Bộ',
    priceVND: 14000,
    category: 'power',
    buyLink: 'https://linhkiendientu.com/cong-tac-dc',
  },
  {
    id: 'bom11',
    nameVi: 'Webcam Máy Tính 720P / Camera Tích Hợp Laptop',
    nameEn: 'HD Webcam 720P / Built-in Laptop Camera',
    purposeVi: 'Thu nhận hình ảnh đầu vào thực tế phục vụ thuật toán AI YOLOv10',
    purposeEn: 'Captures real-time video frames for YOLOv10 AI vision processing',
    quantity: 1,
    unit: 'Cái',
    priceVND: 40000, // Tận dụng camera có sẵn của trường/laptop
    category: 'main',
    buyLink: 'Có sẵn / Máy tính học sinh',
  },
];

export const COST_COMPARISON = {
  aiSmartControlVND: 564000,
  legoSpikeVND: 12500000,
  vexRoboticsVND: 11000000,
  raspberryPiKitVND: 3500000,
};

export const MILESTONES: MilestoneItem[] = [
  {
    id: 'm1',
    phase: 'Giai Đoạn 1',
    periodVi: 'Tháng 09/2025',
    periodEn: 'Sept 2025',
    titleVi: 'Khảo Sát Thực Trạng & Khởi Tạo Ý Tưởng',
    titleEn: 'Requirement Survey & Idea Conception',
    status: 'completed',
    icon: 'Lightbulb',
    deliverablesVi: [
      'Khảo sát nhu cầu học AI & STEM tại Trường PTDTNT THCS Him Lam.',
      'Phát hiện rào cản: Học sinh khó tiếp cận code Python, giá bộ kit thương mại quá đắt (10 - 15 triệu VNĐ).',
      'Đề xuất mô hình bộ điều khiển AI SMART CONTROL chi phí bình dân 564.000 VNĐ.'
    ],
    deliverablesEn: [
      'Surveyed AI & STEM learning needs at Him Lam Boarding School.',
      'Identified barriers: Complex Python code, costly commercial kits ($500+).',
      'Proposed affordable AI SMART CONTROL kit ($24/564k VND).'
    ],
    keyMetricVi: '100% Học sinh THCS được khảo sát mong muốn có bộ kit dễ lắp ghép',
    keyMetricEn: '100% students surveyed desired accessible plug-and-play kits',
    image: ''
  },
  {
    id: 'm2',
    phase: 'Giai Đoạn 2',
    periodVi: 'Tháng 10 - 11/2025',
    periodEn: 'Oct - Nov 2025',
    titleVi: 'Nghiên Cứu R&D Kiến Trúc Mạch & Thuật Toán AI',
    titleEn: 'Hardware R&D & AI Architecture Design',
    status: 'completed',
    icon: 'Cpu',
    deliverablesVi: [
      'Lựa chọn mô hình AI YOLOv10 Nano tối ưu tốc độ xử lý trên máy tính thường.',
      'Lập trình giao thức truyền tín hiệu Serial USB 115200 baud giữa C# / React và Arduino.',
      'Tích hợp mạch I2C PCA9685 mở rộng 16 kênh Servo và Module Relay cách ly opto.'
    ],
    deliverablesEn: [
      'Selected YOLOv10 Nano model optimized for desktop webcams.',
      'Programmed 115200 baud Serial communication bridge.',
      'Integrated PCA9685 I2C 16-channel Servo driver & Optocoupler Relay.'
    ],
    keyMetricVi: 'Độ trễ phản hồi tín hiệu < 50ms',
    keyMetricEn: 'Signal response latency < 50ms',
    image: ''
  },
  {
    id: 'm3',
    phase: 'Giai Đoạn 3',
    periodVi: 'Tháng 12/2025',
    periodEn: 'Dec 2025',
    titleVi: 'Thử Nghiệm Mẫu Mạch Prototype v1.0',
    titleEn: 'Prototype v1.0 Hardware Assembly & Testing',
    status: 'completed',
    icon: 'Wrench',
    deliverablesVi: [
      'Lắp ráp mạch mẫu v1.0 trên testboard thử nghiệm phòng thí nghiệm.',
      'Thử nghiệm kích hoạt thành công Servo mở cửa khi nhận diện học sinh.',
      'Khắc phục lỗi sụt áp Servo bằng cách thêm mạch hạ áp LM2596 5V 3A riêng.'
    ],
    deliverablesEn: [
      'Assembled breadboard prototype v1.0 in lab environment.',
      'Successfully tested Servo door opening on person detection.',
      'Resolved Servo power dip using dedicated LM2596 buck converter.'
    ],
    keyMetricVi: 'Tỷ lệ nhận diện chính xác 94%',
    keyMetricEn: 'AI recognition accuracy 94%',
    image: ''
  },
  {
    id: 'm4',
    phase: 'Giai Đoạn 4',
    periodVi: 'Tháng 01/2026',
    periodEn: 'Jan 2026',
    titleVi: 'Đột Khung Mica & Hoàn Thiện 6 Mô Hình Dự Án',
    titleEn: 'Acrylic Laser Enclosure & 6 Sample Projects',
    status: 'completed',
    icon: 'Layers',
    deliverablesVi: [
      'Thiết kế và đột vỏ hộp Mica bảo vệ mạch AI Control bằng máy cắt Laser.',
      'Xây dựng 6 mô hình dự án mẫu: Cửa thông minh, Thùng rác phân loại, Cảnh báo khẩu trang, Bãi xe barie, Đếm học sinh, Băng chuyền nông sản.',
      'Chuẩn hóa kho mã nguồn Arduino C/C++ dạng thư viện dễ nạp.'
    ],
    deliverablesEn: [
      'Designed & laser-cut protective Acrylic enclosure case.',
      'Built 6 reference STEM models (Smart door, Bin, Mask alert, Barrier...).',
      'Standardized Arduino C/C++ code repository.'
    ],
    keyMetricVi: 'Hoàn thành 6/6 mô hình STEM thực tế',
    keyMetricEn: 'Completed 6/6 practical STEM models',
    image: ''
  },
  {
    id: 'm5',
    phase: 'Giai Đoạn 5',
    periodVi: 'Tháng 02/2026',
    periodEn: 'Feb 2026',
    titleVi: 'Triển Khai Tiết Học STEM Thực Tế Tại Lớp 8A2 & 7A4',
    titleEn: 'Classroom Pilot Testing at 8A2 & 7A4',
    status: 'completed',
    icon: 'Users',
    deliverablesVi: [
      'Thử nghiệm bộ kit AI SMART CONTROL trong các giờ thực hành STEM.',
      'Học sinh tự chọn bài tập, ghép nối kênh ngoại vi và chạy thử nghiệm thành công.',
      'Thu thập số liệu: Giảm 50% thời gian triển khai bài học (từ 30 phút xuống 12 phút).'
    ],
    deliverablesEn: [
      'Piloted kit in hands-on STEM classes at Him Lam school.',
      'Students configured channels and executed live models.',
      'Data collected: 50%+ reduction in class setup duration.'
    ],
    keyMetricVi: 'Tăng 30% mức độ hứng thú & tự giác sáng tạo của học sinh',
    keyMetricEn: '+30% student engagement and creative autonomy',
    image: ''
  },
  {
    id: 'm6',
    phase: 'Giai Đoạn 6',
    periodVi: 'Tháng 03/2026',
    periodEn: 'March 2026',
    titleVi: 'Nộp Hồ Sơ Cuộc Thi Sáng Tạo Cần Thơ 2026 & Nhân Rộng',
    titleEn: 'City STEM Contest Submission & Future Expansion',
    status: 'in-progress',
    icon: 'Award',
    deliverablesVi: [
      'Hoàn thiện Video thuyết minh, Báo cáo thuyết minh sản phẩm dự thi.',
      'Đóng gói Phần Mềm AI SMART CONTROL Interactive Web App.',
      'Sẵn sàng nhân rộng mô hình cho các trường THCS trên địa bàn TP. Cần Thơ.'
    ],
    deliverablesEn: [
      'Finalized presentation video and written competition dossier.',
      'Packaged AI SMART CONTROL Interactive Web App.',
      'Ready for replication across middle schools in Can Tho City.'
    ],
    keyMetricVi: 'Sẵn sàng tranh tài Cuộc thi Sáng Tạo Cần Thơ 2026',
    keyMetricEn: 'Ready for Can Tho Youth Innovation Contest 2026',
    image: ''
  }
];

