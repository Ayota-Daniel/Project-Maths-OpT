import { TextAttributes } from "@opentui/core";

const SelectChallenge = ({
  navigate,
}: {
  navigate: (screen: string) => void;
}) => {
  return (
    <box
      alignItems="center"
      justifyContent="flex-start"
      paddingTop={2}
      flexGrow={1}
    >
      <box justifyContent="center" alignItems="center">
        <ascii-font font="block" text="CLASSIC MODE" />
        <text attributes={TextAttributes.BOLD} marginBottom={1} marginTop={1}>
          Select the base number of your challengers ?
        </text>
        <text attributes={TextAttributes.UNDERLINE} marginBottom={1}>
          Press Backspace to Back Home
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
                name: "BIG CHALLENGE 3",
                description: "In this challenge the number 3 is the base.",
                value: "challenge3",
              },
              {
                name: "BIG CHALLENGE 5",
                description: "In this challenge the number 5 is the base.",
                value: "challenge5",
              },
              {
                name: "BIG CHALLENGE 7",
                description: "In this challenge the number 7 is the base.",
                value: "challenge7",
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
