export interface TeamMember {
  id: string;
  name: string;
  class: string;
  roleVi: string;
  roleEn: string;
  avatar: string;
}

export interface STEMProject {
  id: string;
  titleVi: string;
  titleEn: string;
  category: string;
  icon: string;
  descriptionVi: string;
  descriptionEn: string;
  hardwareNeeded: string[];
  stepsVi: string[];
  stepsEn: string[];
  arduinoSnippet: string;
  targetClass: string;
}

export interface BOMItem {
  id: string;
  nameVi: string;
  nameEn: string;
  purposeVi: string;
  purposeEn: string;
  quantity: number;
  unit: string;
  priceVND: number;
  category: 'main' | 'actuator' | 'power' | 'structure';
  buyLink: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface HardwareChannelConfig {
  id: number;
  enabled: boolean;
  name: string;
  targetClass: string;
  threshold: number;
  outputType: 'servo' | 'relay';
  servoAngle: number; // 0 to 180
  relayState: boolean;
  pinNumber: number;
}
