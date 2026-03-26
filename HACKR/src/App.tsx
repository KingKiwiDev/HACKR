import LogoSVG from "./components/Logo";
import GamePinInput from "./components/PinInput";

const App = () => (
  <main className="container">
    <div className="header">
      <LogoSVG />
      <h1 className="title">HACKR</h1>
      <p>The absolute BEST cheats for Kahoot and Blooket</p>
    </div>
    <div className="content"><br /><br />
      <GamePinInput />
    </div>
  </main>
);

export default App;