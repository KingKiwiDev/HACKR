import { Router, Request, Response } from "express";
import { spawnKahootBots } from "../services/kahoot.js";
import {
  KahootBotRequest,
  BotResponse,
  ErrorResponse,
} from "../types.js";

const router = Router();

/**
 * POST /api/bots/kahoot
 * Spawn Kahoot bots to join a game session
 */
router.post("/kahoot", async (req: Request, res: Response): Promise<void> => {
  try {
    const { gamePin, botCount = 15, botName } = req.body as KahootBotRequest;

    // Validate required fields
    if (!gamePin || typeof gamePin !== "number") {
      const errorRes: ErrorResponse = {
        success: false,
        message: "Invalid request",
        error: "gamePin is required and must be a number",
      };
      res.status(400).json(errorRes);
      return;
    }

    // Validate botCount
    if (botCount && (typeof botCount !== "number" || botCount < 1)) {
      const errorRes: ErrorResponse = {
        success: false,
        message: "Invalid request",
        error: "botCount must be a positive number",
      };
      res.status(400).json(errorRes);
      return;
    }

    console.log(
      `[*] Received request to spawn ${botCount} bots for game PIN: ${gamePin}`
    );

    // Spawn the bots
    const result = await spawnKahootBots(gamePin, botCount, botName);

    const response: BotResponse = {
      success: result.success,
      message: result.message,
      botCount: result.botsSpawned,
      gamePin,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("[!] Error in /kahoot endpoint:", error);
    const errorRes: ErrorResponse = {
      success: false,
      message: "Failed to spawn bots",
      error: error instanceof Error ? error.message : "Unknown error",
    };
    res.status(500).json(errorRes);
  }
});

/**
 * POST /api/bots/blooket
 * Spawn Blooket bots (placeholder for future implementation)
 */
router.post("/blooket", async (req: Request, res: Response): Promise<void> => {
  try {
    const { gamePin } = req.body as { gamePin: number };

    if (!gamePin || typeof gamePin !== "number") {
      const errorRes: ErrorResponse = {
        success: false,
        message: "Invalid request",
        error: "gamePin is required and must be a number",
      };
      res.status(400).json(errorRes);
      return;
    }

    // TODO: Implement Blooket bot logic
    const errorRes: ErrorResponse = {
      success: false,
      message: "Not implemented",
      error: "Blooket bot spawning is not yet implemented",
    };
    res.status(501).json(errorRes);
  } catch (error) {
    const errorRes: ErrorResponse = {
      success: false,
      message: "Failed to spawn bots",
      error: error instanceof Error ? error.message : "Unknown error",
    };
    res.status(500).json(errorRes);
  }
});

export default router;
