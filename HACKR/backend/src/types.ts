// Request types
export interface KahootBotRequest {
  gamePin: number;
  botCount?: number;
  botName?: string;
}

export interface BloobetBotRequest {
  gamePin: number;
  botCount?: number;
  botName?: string;
}

// Response types
export interface BotResponse {
  success: boolean;
  message: string;
  botCount: number;
  gamePin: number;
}

export interface ErrorResponse {
  success: false;
  message: string;
  error: string;
}
