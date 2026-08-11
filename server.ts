import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to get Gemini AI instance safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Chưa cấu hình GEMINI_API_KEY trong môi trường.');
  }
  return new GoogleGenAI({ apiKey });
}

// System prompt for STEM AI Assistant
const STEM_ASSISTANT_SYSTEM = `Bạn là Trợ lý Trí Tuệ Nhân Tạo thuộc đề tài "AI SMART CONTROL - Bộ điều khiển bằng Trí tuệ nhân tạo nâng tầm trải nghiệm STEM" dành cho học sinh THCS và Giáo viên STEM.
Nhiệm vụ của bạn:
1. Giải đáp thắc mắc về nguyên lý hoạt động của AI SMART CONTROL (gồm Modul 1: Phần mềm AI SMART dùng YOLOv8/v10 nhận diện qua Camera, gửi tín hiệu chuỗi Serial qua USB; Modul 2: Phần cứng AI CONTROL dùng Arduino UNO, Module Relay 4 kênh, Mạch điều khiển PCA9685 điều khiển Servo SG92R/SG90, Nguồn LM2596).
2. Hướng dẫn lập trình Arduino C/C++ để đọc chuỗi Serial và điều khiển Relay, Servo.
3. Gợi ý ý tưởng các dự án STEM AI thực tiễn (Cửa tự động, Thùng rác phân loại, Cảnh báo an ninh, Robot phân loại sản phẩm, Mô hình giao thông, Hệ thống điểm danh).
4. Khắc phục sự cố phần cứng, kết nối dây, cài đặt cổng COM, nguồn điện 12V 2A.
Trả lời bằng tiếng Việt thân thiện, rõ ràng, giàu tính giáo dục STEM, trình bày đẹp mắt với định dạng Markdown code snippet khi có lập trình C/C++.`;

// API route for AI Chat
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Nội dung tin nhắn không được để trống.' });
    }

    const ai = getGeminiClient();

    // Construct prompt with context
    let fullPrompt = `${STEM_ASSISTANT_SYSTEM}\n\nLịch sử hội thoại trước:\n`;
    if (Array.isArray(history)) {
      history.slice(-6).forEach((h: { sender: string; text: string }) => {
        fullPrompt += `${h.sender === 'user' ? 'Học sinh' : 'AI Assistant'}: ${h.text}\n`;
      });
    }
    fullPrompt += `\nHọc sinh câu hỏi mới: ${message}\nAI Assistant:`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });

    const replyText = response.text || 'Xin lỗi, trợ lý AI chưa tạo được câu trả lời. Vui lòng thử lại!';
    return res.json({ reply: replyText });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    return res.status(500).json({
      error: error.message || 'Lỗi xử lý AI. Vui lòng kiểm tra GEMINI_API_KEY.',
    });
  }
});

// API route for generating custom Arduino code
app.post('/api/code-gen', async (req, res) => {
  try {
    const { projectTitle, requirements } = req.body;
    const ai = getGeminiClient();

    const prompt = `${STEM_ASSISTANT_SYSTEM}
    Yêu cầu: Viết mã nguồn Arduino (.ino) đầy đủ, chính xác, có chú thích chi tiết bằng tiếng Việt cho dự án STEM AI SMART CONTROL.
    Tên dự án: ${projectTitle || 'Dự án AI STEM tùy chỉnh'}
    Mô tả chi tiết: ${requirements || 'Điều khiển 4 kênh Relay và Servo PCA9685 dựa trên nhận diện đối tượng từ phần mềm AI SMART qua Serial USB baudrate 115200.'}
    Mã nguồn cần bao gồm thư viện Wire.h, Adafruit_PWMServoDriver.h, hàm setup Serial, void loop đọc chuỗi định dạng '<CH1:RELAY:ANGLE;CH2:...>' và xuất tín hiệu điều khiển.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return res.json({ code: response.text });
  } catch (error: any) {
    console.error('Code Gen Error:', error);
    return res.status(500).json({ error: error.message || 'Lỗi sinh mã nguồn Arduino.' });
  }
});

// Setup Vite development server or static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = await vite.transformIndexHtml(
          url,
          `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AI Smart Control - Bộ Điều Khiển Trí Tuệ Nhân Tạo STEM</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet">
  </head>
  <body class="bg-slate-50 text-slate-800 antialiased selection:bg-indigo-500 selection:text-white">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`
        );
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server đang chạy tại http://0.0.0.0:${PORT}`);
  });
}

startServer();
