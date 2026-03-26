/// <reference types="node" />
import { createRequire } from "module";

const require = createRequire(import.meta.url);
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Kahoot = require("kahoot.js-latest");

const BOT_NAME = "YOU GOT HACKR'D :3";

export async function spawnKahootBots(
  gamePin: number,
  botCount: number = 15,
  botName: string = BOT_NAME
): Promise<{ success: boolean; botsSpawned: number; message: string }> {
  const botPromises: Promise<void>[] = [];

  for (let i = 0; i < botCount; i++) {
    const promise = createKahootBot(gamePin, i, botName).catch((err) => {
      console.error(
        `[!] Bot ${i} failed during creation: ${err?.message || "Unknown error"}`
      );
    });
    botPromises.push(promise);
  }

  // Wait for all bots to attempt connection
  await Promise.all(botPromises);

  return {
    success: true,
    botsSpawned: botCount,
    message: `Spawned ${botCount} bots for game PIN ${gamePin}`,
  };
}

async function createKahootBot(
  gamePin: number,
  index: number,
  customName: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const client = new Kahoot();
      // Generate unique bot name with timestamp and random suffix
      const timestamp = Date.now();
      const random = Math.random().toString(36).substring(2, 8);
      const name = `${customName}_${index}_${timestamp.toString().slice(-4)}${random}`;

      // Set timeout to reject if bot doesn't join within 10 seconds
      const timeout = setTimeout(() => {
        reject(new Error(`Bot ${index} connection timeout`));
      }, 10000);

      // Join the game
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      client
        .join(gamePin, name)
        .then(() => {
          clearTimeout(timeout);
          console.log(`[+] ${name} joined successfully!`);
        })
        .catch((err: any) => {
          clearTimeout(timeout);
          const errorMsg = err?.description || err?.message || "Unknown error";
          console.error(`[!] Bot ${index} (${name}) failed: ${errorMsg}`);
          reject(err);
        });

      client.on("Joined", () => {
        console.log(`[✓] ${name} confirmed in lobby`);
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      client.on("QuestionStart", (question: any) => {
        // Randomly pick an answer (0-3)
        const answer = Math.floor(Math.random() * 4);
        question.answer(answer);
        console.log(`[?] ${name} answered: ${answer}`);
      });

      client.on("Disconnect", (reason: string) => {
        console.log(`[-] ${name} disconnected: ${reason}`);
      });

      // Resolve after successful join
      setTimeout(() => {
        resolve();
      }, 500);
    } catch (error) {
      reject(error);
    }
  });
}
