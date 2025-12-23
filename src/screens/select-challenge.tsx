import { TextAttributes } from "@opentui/core";

const SelectChallenge = ({
  navigate,
}: {
  navigate: (screen: string) => void;
}) => {
  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="center">
        <ascii-font font="block" text="CLASSIC MODE" />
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
                name: "CHALLENGE 3",
                description: "",
                value: "challenge3",
              },
              {
                name: "CHALLENGE 5",
                description: "",
                value: "challenge5",
              },
              {
                name: "CHALLENGE 7",
                description: "",
                value: "challenge7",
              },
              {
                name: "BACK",
                description: "",
                value: "back",
              },
            ]}
            style={{ flexGrow: 1 }}
          />
        </box>
      </box>
    </box>
  );
};

export default SelectChallenge;
