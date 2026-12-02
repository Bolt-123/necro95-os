export type AppType = 'notepad' | 'paint' | 'terminal' | 'clippy';

export interface WindowState {
  id: string;
  title: string;
  appType: AppType;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  payload?: any;
}

export interface AgentAction {
  app: AppType;
  command: string;
  content?: string;
}

export interface AgentResponse {
  thought: string;
  speech: string;
  actions: AgentAction[];
}
