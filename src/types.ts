export interface ChatMessage {
  id: string;
  sender: 'scammer' | 'user' | 'system';
  senderName?: string;
  text: string;
  time: string;
  isThreat?: boolean;
}

export interface SecurityScoreItem {
  id: string;
  title: string;
  subtitle: string;
  completed: boolean;
}

export interface QuizQuestion {
  id: string;
  messageText: string;
  senderName: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  scamWeapon: 'urgency' | 'fear' | 'authority' | 'none';
  points: number;
}

export interface SimulatedScenario {
  id: string;
  title: string;
  difficulty: 'fácil' | 'médio' | 'difícil';
  description: string;
  messages: ChatMessage[];
  correctActions: {
    text: string;
    actionType: 'block' | 'call' | 'verify' | 'share';
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface Chapter {
  id: number;
  title: string;
  subtitle?: string;
  tag: string;
}
