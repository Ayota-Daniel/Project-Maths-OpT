import { createCliRenderer } from "@opentui/core";
import { createRoot, useKeyboard } from "@opentui/react";
import { useState } from "react";
import SelectChallenge from "./screens/select-challenge";
import HomeScreen from "./screens/home";
import AdvanceMode from "./screens/advance-mode";
import SkillPlus from "./screens/skill-mode";
import ChallengeLevel from "./screens/challenge-lvl";
import { BigChallenge3 } from "./utils/challenge-3";
import MenuOption from "./components/menu-option";

function App() {
  const [screen, setScreen] = useState("home");

  useKeyboard((key) => {
    if (key.name === "q") {
      process.exit(0);
    }
    if (key.name === "escape") {
      navigate("home");
    }

    // if (key.ctrl && key.name === "c") {
    //   process.exit(0);
    // }
  });

  const navigate = (to: string) => setScreen(to);

  switch (screen) {
    case "classic":
      return (
        <>
          <SelectChallenge navigate={navigate} />
          <MenuOption />
        </>
      );
    case "advance":
      return (
        <>
          <AdvanceMode navigate={navigate} />
          <MenuOption />
        </>
      );
    case "skill+":
      return (
        <>
          <SkillPlus navigate={navigate} />
          <MenuOption />
        </>
      );
    case "exit":
      return process.exit(0);
    case "challenge3":
      return (
        <>
          <ChallengeLevel
            navigate={navigate}
            title="Big Challenge-3"
            bigChallenge={BigChallenge3}
          />
          <MenuOption />
        </>
      );
    case "challenge5":
      return (
        <>
          <ChallengeLevel
            navigate={navigate}
            title="Big Challenge-5"
            bigChallenge={BigChallenge3}
          />
          <MenuOption />
        </>
      );
    case "challenge7":
      return (
        <>
          <ChallengeLevel
            navigate={navigate}
            title="Big Challenge-7"
            bigChallenge={BigChallenge3}
          />
          <MenuOption />
        </>
      );
    default:
      return (
        <>
          <HomeScreen navigate={navigate} />
          <MenuOption />
        </>
      );
  }
}

const renderer = await createCliRenderer();
createRoot(renderer).render(<App />);
