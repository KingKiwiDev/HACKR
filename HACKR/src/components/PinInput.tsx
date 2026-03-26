import { useState } from "react";
import React from "react";
import { spawnKahootBots, spawnBlooketBots } from "../api/bots";
import config from "./config";
import "../styles/controls.css";

type Mode = "normal" | "vip" | "owner";

const GamePinInput = () => {
  const [mode, setMode] = useState<Mode>("normal");
  const [vipPassword, setVipPassword] = useState("");
  const [ownerPassword, setOwnerPassword] = useState("");
  const [showVipInput, setShowVipInput] = useState(false);
  const [showOwnerInput, setShowOwnerInput] = useState(false);
  const [vipUnlocked, setVipUnlocked] = useState(false);
  const [ownerUnlocked, setOwnerUnlocked] = useState(false);

  const [inputValue, setInputValue] = useState("");
  const [botCount, setBotCount] = useState(config.NUMBER_OF_BOTS || 15);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Hardcoded passwords (in production, these should be environment variables)
  const VIP_PASSWORD = "vip2026kiwi";
  const OWNER_PASSWORD = "KingKiwiDEV";

  const getMaxBots = () => {
    if (ownerUnlocked) return 99999;
    if (vipUnlocked) return 500;
    return 100;
  };

  const getModeLabel = () => {
    if (ownerUnlocked) return "👑 OWNER MODE";
    if (vipUnlocked) return "💎 VIP MODE";
    return "🎮 NORMAL MODE";
  };

  const handleVipPassword = () => {
    if (vipPassword === VIP_PASSWORD) {
      setVipUnlocked(true);
      setShowVipInput(false);
      setMode("vip");
      setMessage({ type: "success", text: "✓ VIP Mode activated!" });
      setVipPassword("");
      setTimeout(() => setMessage(null), 3000);
    } else {
      setMessage({ type: "error", text: "✗ Incorrect VIP password" });
    }
  };

  const handleOwnerPassword = () => {
    if (ownerPassword === OWNER_PASSWORD) {
      setOwnerUnlocked(true);
      setVipUnlocked(false);
      setShowOwnerInput(false);
      setMode("owner");
      setMessage({ type: "success", text: "✓ OWNER Mode activated! 👑" });
      setOwnerPassword("");
      setTimeout(() => setMessage(null), 3000);
    } else {
      setMessage({ type: "error", text: "✗ Incorrect OWNER password" });
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleBotCountChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const max = getMaxBots();
    const value = Math.max(1, Math.min(max, Number(event.target.value)));
    setBotCount(value);
  };

  const spawnBots = async (game: "kahoot" | "blooket") => {
    if (!inputValue.trim()) {
      setMessage({ type: "error", text: "Please enter a game PIN" });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      const gamePin = Number(inputValue);
      let result;

      if (game === "kahoot") {
        result = await spawnKahootBots(gamePin, botCount);
      } else {
        result = await spawnBlooketBots(gamePin, botCount);
      }

      setMessage({
        type: "success",
        text: `✓ ${result.message}`,
      });
      setInputValue("");
    } catch (error) {
      setMessage({
        type: "error",
        text: `✗ ${error instanceof Error ? error.message : `Failed to spawn ${game} bots`}`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="controls-panel">
      {/* Mode Selection */}
      <div className="mode-selector">
        <label>Mode: <span className="mode-label">{getModeLabel()}</span></label>
        <div className="mode-buttons">
          <button
            className={`mode-btn normal-mode ${mode === "normal" && !vipUnlocked && !ownerUnlocked ? "active" : ""}`}
            onClick={() => {
              setMode("normal");
              setVipUnlocked(false);
              setOwnerUnlocked(false);
              setBotCount(config.NUMBER_OF_BOTS || 15);
            }}
            disabled={isLoading}
          >
            Normal
          </button>
          <button
            className={`mode-btn vip-mode ${vipUnlocked ? "active" : ""}`}
            onClick={() => setShowVipInput(!showVipInput)}
            disabled={isLoading}
          >
            💎 VIP
          </button>
          <button
            className={`mode-btn owner-mode ${ownerUnlocked ? "active" : ""}`}
            onClick={() => setShowOwnerInput(!showOwnerInput)}
            disabled={isLoading}
          >
            👑 OWNER
          </button>
        </div>

        {showVipInput && !vipUnlocked && (
          <div className="password-input-group">
            <input
              type="password"
              placeholder="Enter VIP password"
              value={vipPassword}
              onChange={(e) => setVipPassword(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleVipPassword()}
              disabled={isLoading}
              className="password-input"
            />
            <button
              onClick={handleVipPassword}
              disabled={isLoading}
              className="password-btn"
            >
              Unlock VIP
            </button>
          </div>
        )}

        {showOwnerInput && !ownerUnlocked && (
          <div className="password-input-group">
            <input
              type="password"
              placeholder="Enter OWNER password"
              value={ownerPassword}
              onChange={(e) => setOwnerPassword(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleOwnerPassword()}
              disabled={isLoading}
              className="password-input"
            />
            <button
              onClick={handleOwnerPassword}
              disabled={isLoading}
              className="password-btn"
            >
              Unlock OWNER
            </button>
          </div>
        )}
      </div>

      <div className="control-group">
        <label htmlFor="gamePin">Game PIN</label>
        <input
          type="number"
          id="gamePin"
          className="pin-input"
          placeholder="Enter game PIN"
          value={inputValue}
          onChange={handleInputChange}
          disabled={isLoading}
        />
      </div>

      <div className="control-group">
        <label htmlFor="botCount">
          Number of Bots: <span className="bot-count-value">{botCount}</span>
          {getMaxBots() === 99999 && <span className="unlimited-badge">∞ Unlimited</span>}
          {getMaxBots() === 500 && <span className="vip-badge">VIP: Max 500</span>}
        </label>
        <div className="slider-container">
          <input
            type="range"
            id="botCount"
            className="bot-count-slider"
            min="1"
            max={getMaxBots()}
            value={botCount}
            onChange={handleBotCountChange}
            disabled={isLoading}
          />
          <input
            type="number"
            className="bot-count-input"
            min="1"
            max={getMaxBots()}
            value={botCount}
            onChange={handleBotCountChange}
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="buttons-group">
        <button
          className="game-button kahoot-btn"
          onClick={() => spawnBots("kahoot")}
          disabled={isLoading}
          title="Spawn Kahoot bots"
        >
          <img src="/kahoot.svg" alt="Kahoot" />
          <span>Kahoot</span>
        </button>
        <button
          className="game-button blooket-btn"
          onClick={() => spawnBots("blooket")}
          disabled={isLoading}
          title="Spawn Blooket bots"
        >
          <img src="/blooket.png" alt="Blooket" />
          <span>Blooket</span>
        </button>
      </div>

      {message && (
        <div className={`message message-${message.type}`}>
          <p>{message.text}</p>
        </div>
      )}
    </div>
  );
};

export default GamePinInput;
