// API client for backend communication

import config from "../components/config";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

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

type ApiResponse = BotResponse | ErrorResponse;

/**
 * Spawn Kahoot bots for a game session
 * @param gamePin - The Kahoot game PIN
 * @param botCount - Number of bots to spawn (default: 15)
 * @param botName - Optional custom bot name prefix
 */
export async function spawnKahootBots(
  gamePin: number,
  botCount: number = 15
): Promise<BotResponse> {
  const botName = config.BOT_NAME
  const response = await fetch(`${API_URL}/api/bots/kahoot`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      gamePin,
      botCount,
      botName,
    }),
  });

  const data = (await response.json()) as ApiResponse;

  if (!response.ok) {
    const error = data as ErrorResponse;
    throw new Error(
      error.error || error.message || "Failed to spawn bots"
    );
  }

  return data as BotResponse;
}

/**
 * Spawn Blooket bots for a game session
 * @param gamePin - The Blooket game PIN
 * @param botCount - Number of bots to spawn (default: 15)
 * @param botName - Optional custom bot name prefix
 */
export async function spawnBlooketBots(
  gamePin: number,
  botCount: number = 15
): Promise<BotResponse> {
  const botName = config.BOT_NAME
  const response = await fetch(`${API_URL}/api/bots/blooket`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      gamePin,
      botCount,
      botName,
    }),
  });

  const data = (await response.json()) as ApiResponse;

  if (!response.ok) {
    const error = data as ErrorResponse;
    throw new Error(
      error.error || error.message || "Failed to spawn bots"
    );
  }

  return data as BotResponse;
}
