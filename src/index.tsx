import { createCliRenderer } from "@opentui/core";
import { createRoot, useAppContext, useRenderer } from "@opentui/react";
import { useState } from "react";
import SelectChallenge from "./screens/select-challenge";
import HomeScreen from "./screens/home";
import AdvanceMode from "./screens/advance-mode";
import SkillPlus from "./screens/skill-mode";

function App() {
  const [screen, setScreen] = useState("home");

  const render = useRenderer();

  const navigate = (to: string) => setScreen(to);

  switch (screen) {
    case "classic":
      return <SelectChallenge navigate={navigate} />;
    case "advance":
      return <AdvanceMode navigate={navigate} />;
    case "skill+":
      return <SkillPlus navigate={navigate} />;
    case "exit":
      return;
    default:
      return <HomeScreen navigate={navigate} />;
  }
}

const renderer = await createCliRenderer();
createRoot(renderer).render(<App />);
