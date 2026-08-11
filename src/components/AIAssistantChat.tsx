import React, { useState } from 'react';
import { Bot, Send, User, Sparkles, Code2, RefreshCw, AlertCircle, Copy, Check } from 'lucide-react';
import { ChatMessage } from '../types';

interface AIAssistantChatProps {
  lang: 'vi' | 'en';
}

export const AIAssistantChat: React.FC<AIAssistantChatProps> = ({ lang }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: lang === 'vi'
        ? 'Xin chào các bạn học sinh và thầy cô! Tôi là Trợ Lý AI STEM chuyên về đề tài AI SMART CONTROL. Bạn có thể hỏi tôi bất kỳ câu hỏi nào về nhận diện YOLO, đấu nối mạch Arduino, Relay, Servo PCA9685 hoặc nhờ tôi viết code C++ tùy chỉnh cho dự án của bạn!'
        : 'Hello! I am your AI STEM Tutor for AI SMART CONTROL. Ask me anything about YOLO detection, Arduino wiring, or request custom C++ code!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  // Suggested Prompts
  const suggestions = [
    'Hướng dẫn đấu nối dây Servo PCA9685 với Arduino UNO?',
    'Viết code Arduino tự động mở cửa khi phát hiện người?',
    'Làm thế nào để phân loại chai nhựa và cốc giấy bằng AI?',
    'Khắc phục lỗi AI nhận diện sai hoặc Servo không quay?',
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Lỗi phản hồi');

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `⚠️ Lỗi: ${err.message || 'Không thể kết nối đến Trợ lý Gemini AI. Vui lòng thử lại.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="bg-indigo-100 text-indigo-700 font-extrabold px-3.5 py-1 rounded-full text-xs uppercase tracking-wider">
            TRỢ LÝ HỌC TẬP TƯƠNG TÁC
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 flex items-center gap-2">
            <Bot className="w-8 h-8 text-indigo-600" />
            <span>Trợ Lý Gemini AI STEM Tutor</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Giải đáp thắc mắc, sinh mã nguồn Arduino (.ino) tự động & hướng dẫn sửa lỗi phần cứng 24/7.
          </p>
        </div>

        <button
          onClick={() => setMessages([messages[0]])}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 transition-colors self-start md:self-auto"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Làm Mới Cuộc Hỏi Đáp</span>
        </button>
      </div>

      {/* Main Chat Box */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col h-[550px]">
        
        {/* Messages Stream */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                  msg.sender === 'user'
                    ? 'bg-slate-900 text-white'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-4 text-xs sm:text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none whitespace-pre-wrap'
                }`}
              >
                <div>{msg.text}</div>
                <div
                  className={`text-[10px] mt-2 font-mono ${
                    msg.sender === 'user' ? 'text-indigo-200 text-right' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-indigo-600 rounded-2xl flex items-center justify-center text-white animate-bounce">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-white p-4 rounded-3xl border border-slate-200 text-xs text-slate-500 font-medium flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-ping"></div>
                <span>Gemini AI đang suy nghĩ và viết câu trả lời...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-slate-200 space-y-3">
          
          {/* Prompt Suggestions Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {suggestions.map((s, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(s)}
                className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-indigo-200/60 whitespace-nowrap transition-colors shrink-0"
              >
                ✨ {s}
              </button>
            ))}
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === 'vi' ? 'Nhập câu hỏi hoặc yêu cầu viết code Arduino...' : 'Type your STEM question or Arduino code request...'}
              className="flex-1 bg-slate-100 text-slate-900 text-xs sm:text-sm font-medium p-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white p-3.5 rounded-2xl transition-all shadow-md shadow-indigo-200"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
