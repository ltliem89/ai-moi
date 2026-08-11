import React, { useState, useRef, useEffect } from 'react';
import { Camera, Cpu, Zap, Power, ShieldCheck, Play, Pause, RefreshCw, Sliders, CheckCircle2, AlertCircle, Terminal, Radio, Eye, EyeOff, Wrench, Upload, Video, Image as ImageIcon } from 'lucide-react';
import { HardwareChannelConfig } from '../types';

interface LabViewProps {
  lang: 'vi' | 'en';
}

export const LabView: React.FC<LabViewProps> = ({ lang }) => {
  // Serial Port State
  const [comPort, setComPort] = useState<string>('COM3');
  const [baudRate, setBaudRate] = useState<number>(115200);
  const [isConnected, setIsConnected] = useState<boolean>(true);
  const [serialLogs, setSerialLogs] = useState<string[]>([
    '[SYSTEM] AI SMART CONTROL Core Initialized.',
    '[YOLO] Loaded YOLOv10 Nano model weights.',
    '[SERIAL] Opened COM3 at 115200 baud successfully.',
    '[PCA9685] I2C Address 0x40 detected (16-channel Servo driver).',
  ]);

  // AI Camera & Media State
  const [feedSource, setFeedSource] = useState<'preset' | 'upload_video' | 'upload_image' | 'webcam'>('preset');
  const [customVideoSrc, setCustomVideoSrc] = useState<string | null>(null);
  const [customImageSrc, setCustomImageSrc] = useState<string | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<'classroom' | 'door' | 'recycling' | 'fruits'>('classroom');
  const [confidence, setConfidence] = useState<number>(0.75);
  const [fps, setFps] = useState<number>(32);

  const videoRef = useRef<HTMLVideoElement>(null);
  const webcamRef = useRef<HTMLVideoElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  // Handle Video Upload
  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomVideoSrc(url);
      setFeedSource('upload_video');
    }
  };

  // Handle Image Upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomImageSrc(url);
      setFeedSource('upload_image');
    }
  };

  // Handle Webcam Start
  useEffect(() => {
    if (feedSource === 'webcam') {
      navigator.mediaDevices?.getUserMedia({ video: true })
        .then((stream) => {
          if (webcamRef.current) {
            webcamRef.current.srcObject = stream;
          }
        })
        .catch((err) => {
          console.warn('Webcam permission or device error:', err);
          alert(lang === 'vi' ? 'Không thể truy cập camera. Vui lòng kiểm tra quyền camera!' : 'Cannot access webcam.');
          setFeedSource('preset');
        });
    } else {
      if (webcamRef.current?.srcObject) {
        const stream = webcamRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [feedSource]);

  // Default Channel Configurations
  const [channels, setChannels] = useState<HardwareChannelConfig[]>([
    {
      id: 1,
      enabled: true,
      name: 'Kênh 1: Servo Mở Cửa Tự Động',
      targetClass: 'person',
      threshold: 1,
      outputType: 'servo',
      servoAngle: 90,
      relayState: false,
      pinNumber: 0, // PCA9685 Ch 0
    },
    {
      id: 2,
      enabled: true,
      name: 'Kênh 2: Thùng Rác Phân Loại Chai Nhựa',
      targetClass: 'bottle',
      threshold: 1,
      outputType: 'servo',
      servoAngle: 45,
      relayState: false,
      pinNumber: 1, // PCA9685 Ch 1
    },
    {
      id: 3,
      enabled: true,
      name: 'Kênh 3: Relay Còi Báo Động / Khẩu Trang',
      targetClass: 'cell phone',
      threshold: 1,
      outputType: 'relay',
      servoAngle: 0,
      relayState: false,
      pinNumber: 2, // Arduino D2
    },
    {
      id: 4,
      enabled: false,
      name: 'Kênh 4: Relay Đèn Chiếu Sáng Lớp Học',
      targetClass: 'person',
      threshold: 2,
      outputType: 'relay',
      servoAngle: 0,
      relayState: false,
      pinNumber: 4, // Arduino D4
    },
  ]);

  // Detected Objects in Current Preset
  const presetDetections = {
    classroom: [
      { class: 'person', label: 'Học sinh (Person)', count: 3, confidence: 0.94, bbox: [20, 25, 35, 60] },
      { class: 'cell phone', label: 'Điện thoại (Cell Phone)', count: 1, confidence: 0.88, bbox: [65, 50, 15, 20] },
      { class: 'book', label: 'Sách vở (Book)', count: 2, confidence: 0.91, bbox: [40, 70, 20, 15] },
    ],
    door: [
      { class: 'person', label: 'Học sinh đến gần (Person)', count: 1, confidence: 0.97, bbox: [30, 20, 40, 70] },
    ],
    recycling: [
      { class: 'bottle', label: 'Chai nhựa (Bottle)', count: 2, confidence: 0.93, bbox: [25, 35, 20, 40] },
      { class: 'cup', label: 'Cốc giấy (Cup)', count: 1, confidence: 0.86, bbox: [60, 40, 18, 30] },
    ],
    fruits: [
      { class: 'apple', label: 'Quả táo (Apple)', count: 3, confidence: 0.95, bbox: [20, 40, 25, 25] },
    ],
  };

  const currentDetections = presetDetections[selectedPreset];

  // Auto Serial Stream Simulator
  useEffect(() => {
    if (!isConnected) return;

    const interval = setInterval(() => {
      const activeTrigger = channels.find((ch) => ch.enabled);
      if (activeTrigger) {
        const timestamp = new Date().toLocaleTimeString();
        const detected = currentDetections.find((d) => d.class === activeTrigger.targetClass);

        if (detected && detected.count >= activeTrigger.threshold) {
          if (activeTrigger.outputType === 'servo') {
            const logMsg = `[TX ${timestamp}] PCA9685_SET_SERVO(CH:${activeTrigger.pinNumber}, ANGLE:${activeTrigger.servoAngle}°) <- Triggered by '${detected.class}'`;
            setSerialLogs((prev) => [...prev.slice(-15), logMsg]);
          } else {
            const logMsg = `[TX ${timestamp}] ARDUINO_RELAY_WRITE(PIN:D${activeTrigger.pinNumber}, STATE:HIGH) <- Triggered by '${detected.class}'`;
            setSerialLogs((prev) => [...prev.slice(-15), logMsg]);
          }
        }
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isConnected, channels, selectedPreset]);

  const toggleConnection = () => {
    if (isConnected) {
      setIsConnected(false);
      setSerialLogs((prev) => [...prev, `[SERIAL] Closed ${comPort}.`]);
    } else {
      setIsConnected(true);
      setSerialLogs((prev) => [...prev, `[SERIAL] Connected to ${comPort} at ${baudRate} baud.`]);
    }
  };

  const updateChannel = (id: number, key: keyof HardwareChannelConfig, value: any) => {
    setChannels((prev) =>
      prev.map((ch) => (ch.id === id ? { ...ch, [key]: value } : ch))
    );
  };

  const manualTestChannel = (ch: HardwareChannelConfig) => {
    const timestamp = new Date().toLocaleTimeString();
    if (ch.outputType === 'servo') {
      const msg = `[MANUAL TEST ${timestamp}] Executed PCA9685 Channel ${ch.pinNumber} -> Rotate to ${ch.servoAngle}°`;
      setSerialLogs((prev) => [...prev.slice(-15), msg]);
    } else {
      const nextState = !ch.relayState;
      updateChannel(ch.id, 'relayState', nextState);
      const msg = `[MANUAL TEST ${timestamp}] Toggled Relay Digital Pin D${ch.pinNumber} -> ${nextState ? 'HIGH' : 'LOW'}`;
      setSerialLogs((prev) => [...prev.slice(-15), msg]);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Top Serial Connection & Status Bar */}
      <div className="bg-slate-900 text-white rounded-3xl p-5 md:p-6 border border-slate-800 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left: Port Selection & Connection */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Radio className={`w-5 h-5 ${isConnected ? 'text-emerald-400 animate-pulse' : 'text-rose-500'}`} />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
              TRUYỀN THÔNG SERIAL USB
            </span>
          </div>

          {/* Port Selector */}
          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400">CỔNG:</span>
            <select
              value={comPort}
              onChange={(e) => setComPort(e.target.value)}
              disabled={isConnected}
              className="bg-transparent text-xs font-mono font-bold text-white focus:outline-none cursor-pointer"
            >
              <option value="COM3" className="bg-slate-900">COM3 (Arduino UNO)</option>
              <option value="COM4" className="bg-slate-900">COM4 (CH340)</option>
              <option value="COM7" className="bg-slate-900">COM7 (FTDI)</option>
              <option value="/dev/ttyUSB0" className="bg-slate-900">/dev/ttyUSB0</option>
            </select>
          </div>

          {/* Baud Rate */}
          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400">BAUD:</span>
            <select
              value={baudRate}
              onChange={(e) => setBaudRate(Number(e.target.value))}
              disabled={isConnected}
              className="bg-transparent text-xs font-mono font-bold text-white focus:outline-none cursor-pointer"
            >
              <option value={115200} className="bg-slate-900">115200</option>
              <option value={9600} className="bg-slate-900">9600</option>
            </select>
          </div>

          {/* Connect / Disconnect Button */}
          <button
            onClick={toggleConnection}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all shadow-md ${
              isConnected
                ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-900/40'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/40'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>{isConnected ? 'NGẮT KẾT NỐI' : 'KẾT NỐI ARDUINO'}</span>
          </button>
        </div>

        {/* Right Status Badge */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-[10px] font-mono text-slate-400 block uppercase">Trạng thái mô hình AI</span>
            <span className="text-xs font-extrabold text-emerald-400">YOLOv10 Nano Ready (32 FPS)</span>
          </div>
          <span className="bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 text-xs font-bold px-3 py-1.5 rounded-xl font-mono">
            PCA9685: 0x40 ACTIVE
          </span>
        </div>
      </div>

      {/* Main Interactive Grid: Left 7 cols AI Vision Feed, Right 5 cols Channels & Serial Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 7 cols: Camera Frame & AI Detections */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-6">
          
          {/* Header Controls */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="bg-indigo-100 text-indigo-700 font-extrabold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                  THỬ NGHIỆM AI VỚI TỰ NẠP MEDIA (.MP4 / ẢNH)
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-2">
                  Nhận Diện Hình Ảnh YOLOv10
                </h2>
              </div>

              {/* Hidden file inputs */}
              <input
                type="file"
                ref={videoInputRef}
                onChange={handleVideoUpload}
                accept="video/mp4,video/webm"
                className="hidden"
              />
              <input
                type="file"
                ref={imageInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
              />

              {/* Feed Selector */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs font-bold">
                <button
                  onClick={() => videoInputRef.current?.click()}
                  className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                    feedSource === 'upload_video' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Video .mp4</span>
                </button>

                <button
                  onClick={() => imageInputRef.current?.click()}
                  className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                    feedSource === 'upload_image' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Ảnh thực tế</span>
                </button>

                <button
                  onClick={() => setFeedSource('webcam')}
                  className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                    feedSource === 'webcam' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Webcam</span>
                </button>
              </div>
            </div>

            {/* Scene Preset Buttons if preset mode */}
            <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200 text-xs">
              <span className="font-bold text-slate-500 uppercase text-[10px]">Mẫu có sẵn:</span>
              {[
                { id: 'classroom', label: 'Lớp học' },
                { id: 'door', label: 'Cửa ra vào' },
                { id: 'recycling', label: 'Phân loại rác' },
                { id: 'fruits', label: 'Nông sản' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPreset(p.id as any);
                    setFeedSource('preset');
                  }}
                  className={`px-2.5 py-1 rounded-lg transition-all font-semibold ${
                    feedSource === 'preset' && selectedPreset === p.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Simulated / Real Video Canvas Box */}
          <div className="relative aspect-video bg-slate-950 rounded-2xl overflow-hidden border-2 border-slate-900 shadow-inner group flex items-center justify-center">
            
            {feedSource === 'upload_video' && customVideoSrc ? (
              <video
                ref={videoRef}
                src={customVideoSrc}
                controls
                autoPlay
                loop
                className="w-full h-full object-contain"
              />
            ) : feedSource === 'upload_image' && customImageSrc ? (
              <img
                src={customImageSrc}
                alt="Uploaded Test Device"
                className="w-full h-full object-contain"
              />
            ) : feedSource === 'webcam' ? (
              <video
                ref={webcamRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />
            ) : (
              <div className="w-full h-full relative">
                {/* Clean SVG Vector Graphic for preset when offline/local */}
                <svg className="w-full h-full bg-slate-900" viewBox="0 0 800 450" fill="none">
                  <rect width="800" height="450" fill="#0F172A" />
                  <grid width="800" height="450" stroke="#1E293B" strokeWidth="1" />
                  <circle cx="400" cy="225" r="120" stroke="#312E81" strokeWidth="2" strokeDasharray="4 4" />
                  <path d="M 250,225 L 550,225 M 400,100 L 400,350" stroke="#312E81" strokeWidth="1" />
                  <text x="400" y="220" textAnchor="middle" fill="#818CF8" fontSize="16" fontWeight="bold">
                    AI SMART CONTROL CAM #{selectedPreset.toUpperCase()}
                  </text>
                  <text x="400" y="255" textAnchor="middle" fill="#94A3B8" fontSize="12">
                    YOLOv10 Real-time Video Stream Simulation
                  </text>
                </svg>
              </div>
            )}

            {/* Simulated Bounding Boxes Overlay */}
            {currentDetections.map((det, idx) => {
              const [left, top, width, height] = det.bbox;
              return (
                <div
                  key={idx}
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    width: `${width}%`,
                    height: `${height}%`,
                  }}
                  className="absolute border-2 border-emerald-400 bg-emerald-500/20 rounded-lg shadow-lg shadow-emerald-500/30 transition-all duration-300 animate-pulse flex flex-col justify-between p-1.5 pointer-events-none"
                >
                  <div className="bg-emerald-600 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded shadow self-start">
                    {det.class.toUpperCase()} {(det.confidence * 100).toFixed(0)}%
                  </div>
                  <div className="text-[9px] font-mono font-bold text-emerald-200 bg-slate-900/80 px-1.5 py-0.5 rounded self-end">
                    SL: {det.count}
                  </div>
                </div>
              );
            })}

            {/* FPS & Status Overlay */}
            <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-emerald-400 text-[10px] font-mono font-bold px-2.5 py-1 rounded-xl border border-slate-700/80">
              ⚡ 32 FPS • CONF: {(confidence * 100).toFixed(0)}%
            </div>
          </div>

          {/* AI Confidence Slider */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Ngưỡng Độ Tin Cậy AI (Confidence Threshold)</span>
              <span className="font-mono text-indigo-600 font-extrabold">{(confidence * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.30"
              max="0.95"
              step="0.05"
              value={confidence}
              onChange={(e) => setConfidence(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          {/* Current Detected Summary Pills */}
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
              Đối tượng AI đang phát hiện trực tiếp:
            </span>
            <div className="flex flex-wrap gap-2">
              {currentDetections.map((d, i) => (
                <span
                  key={i}
                  className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-extrabold px-3 py-1.5 rounded-xl flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{d.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 cols: 4 Hardware Channels Control */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Sliders className="w-5 h-5 text-indigo-600" />
                <span>Cấu Hình 4 Kênh AI SMART</span>
              </h3>
            </div>

            {/* Channels List */}
            <div className="space-y-4">
              {channels.map((ch) => (
                <div
                  key={ch.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    ch.enabled
                      ? 'bg-white border-indigo-200 shadow-md ring-1 ring-indigo-500/10'
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={ch.enabled}
                        onChange={(e) => updateChannel(ch.id, 'enabled', e.target.checked)}
                        className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                      />
                      <span className="font-extrabold text-xs text-slate-900">{ch.name}</span>
                    </div>

                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600 uppercase">
                      {ch.outputType === 'servo' ? `PCA9685 Ch ${ch.pinNumber}` : `Relay D${ch.pinNumber}`}
                    </span>
                  </div>

                  {/* Channel Controls when Enabled */}
                  {ch.enabled && (
                    <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
                      
                      {/* Trigger Object Class & Threshold */}
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] text-slate-500 font-bold block mb-1">ĐỐI TƯỢNG AI</label>
                          <select
                            value={ch.targetClass}
                            onChange={(e) => updateChannel(ch.id, 'targetClass', e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 font-bold text-slate-800 text-xs"
                          >
                            <option value="person">Người (person)</option>
                            <option value="bottle">Chai nhựa (bottle)</option>
                            <option value="cell phone">Điện thoại (cell phone)</option>
                            <option value="apple">Quả táo (apple)</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] text-slate-500 font-bold block mb-1">LOẠI NGOẠI VI</label>
                          <select
                            value={ch.outputType}
                            onChange={(e) => updateChannel(ch.id, 'outputType', e.target.value as any)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 font-bold text-slate-800 text-xs"
                          >
                            <option value="servo">Động cơ Servo</option>
                            <option value="relay">Module Relay 5V</option>
                          </select>
                        </div>
                      </div>

                      {/* Servo Angle Slider OR Relay Switch */}
                      {ch.outputType === 'servo' ? (
                        <div>
                          <div className="flex justify-between font-bold text-slate-700 text-[11px] mb-1">
                            <span>Góc quay Servo Target:</span>
                            <span className="font-mono text-indigo-600">{ch.servoAngle}°</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="180"
                            step="5"
                            value={ch.servoAngle}
                            onChange={(e) => updateChannel(ch.id, 'servoAngle', parseInt(e.target.value))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-200">
                          <span className="font-bold text-slate-700">Trạng thái Relay:</span>
                          <span className={`font-mono font-extrabold px-2 py-0.5 rounded text-[10px] ${ch.relayState ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                            {ch.relayState ? 'HIGH (BẬT)' : 'LOW (TẮT)'}
                          </span>
                        </div>
                      )}

                      {/* Test Action Button */}
                      <button
                        onClick={() => manualTestChannel(ch)}
                        className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 border border-indigo-200"
                      >
                        <Zap className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Thử nghiệm kích hoạt ngay</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Serial Monitor Log Box */}
          <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span>MONITOR NHẬN/GỬI SERIAL (115200)</span>
              </span>
              <button
                onClick={() => setSerialLogs([])}
                className="text-[10px] text-slate-400 hover:text-white font-mono underline"
              >
                Xóa Log
              </button>
            </div>

            <div className="bg-slate-950 p-3 rounded-2xl h-36 overflow-y-auto font-mono text-[11px] space-y-1.5 text-emerald-400 shadow-inner">
              {serialLogs.map((log, idx) => (
                <div key={idx} className="leading-tight break-all">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

