import { TextAttributes } from "@opentui/core";

const HomeScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
  return (
    <box
      alignItems="center"
      justifyContent="flex-start"
      paddingTop={2}
      flexGrow={1}
    >
      <box justifyContent="center" alignItems="center" flexGrow={1}>
        <ascii-font font="block" text="Project Maths" />
        <text attributes={TextAttributes.BOLD}>
          Ready to challenge your Arithmetical skills ?
        </text>
        <text
          attributes={TextAttributes.UNDERLINE}
          marginTop={1}
          marginBottom={1}
        >
          Main Menu
        </text>
        <box
          style={{
            width: 60,
            height: 10,
            marginBottom: 1,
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
