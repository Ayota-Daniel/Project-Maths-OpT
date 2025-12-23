import { TextAttributes } from "@opentui/core";
import { useState } from "react";

const HomeScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
  const [inputValue, setInputValue] = useState("Home");
  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="center">
        <ascii-font font="block" text="Project Maths" />
        <text attributes={TextAttributes.BOLD}>
          Ready to challenge your Arithmetical skills ?
        </text>
        <text marginTop={1} marginBottom={1}>
          Main Menu
        </text>
        <box
          style={{
            width: 60,
            height: 10,
            marginBottom: 1,
            // border: true,
          }}
        >
          <select
            focused
            showScrollIndicator
            showDescription={true}
            onSelect={(_, option) => navigate(option?.value)}
            options={[
              {
                name: "CLASSIQUE",
                description: "Grind the different levels of the game",
                value: "classic",
              },
              {
                name: "ADVANCE",
                description: "Test your skills with a time limit per level",
                value: "advance",
              },
              {
                name: "SKILL+",
                description: "Try our news rogue light in Arithmetic ",
                value: "skill+",
              },
              {
                name: "EXIT",
                description: "",
                value: "exit",
              },
            ]}
            style={{ flexGrow: 1 }}
          />
        </box>
      </box>
    </box>
  );
};

export default HomeScreen;
