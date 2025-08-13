
// Chat and Widget Types
export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

export interface WidgetAction {
  type: string;
  flowId: string;
  payload: any;
}

export interface WidgetFlow {
  id: string;
  type: string;
  state: any;
}

export interface DataChannelMessage {
  type: 'chat' | 'widget_action' | 'widget_result';
  data: any;
  timestamp?: string;
}

// Widget Component Props
export interface WidgetComponentProps {
  widgetType: string;
  state: any;
  onAction: (action: WidgetAction) => void;
  flowId: string;
}

// Voice Assistant Types
export interface VoiceAssistantComponentProps {
  chatMessages: ChatMessage[];
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  widgetFlows: WidgetFlow[];
  setWidgetFlows: React.Dispatch<React.SetStateAction<WidgetFlow[]>>;
  onWidgetAction: (action: WidgetAction) => void;
}
