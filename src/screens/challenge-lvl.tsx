import { TextAttributes } from "@opentui/core";
import type { Level } from "../utils/types";
import { useState } from "react";
import Stage from "./stage";

const ChallengeLevel = ({
  navigate,
  bigChallenge,
  title,
}: {
  navigate: (screen: string) => void;
  bigChallenge: Level[];
  title: string;
}) => {
  const [stageScreen, setStageScreen] = useState("");
  const [stage, setStage] = useState(1);
  const [score, setScore] = useState(0);

  const nestedNavigate = (to: string) => setStageScreen(to);
  const updateScore = (score: number) => setScore(score);
  const updateStage = (stage: number) => setStage(stage);

  switch (stageScreen) {
    case "stage":
      if (bigChallenge.length > 0 && stage <= bigChallenge.length) {
        return (
          <Stage
            title={`Stage ${stage}`}
            score={score}
            challenge={bigChallenge[stage - 1]!}
            updateScore={updateScore}
            updateStage={updateStage}
          />
        );
      }
      setStageScreen("");
      return;

    default:
      return (
        <box
          alignItems="center"
          justifyContent="flex-start"
          paddingTop={2}
          flexGrow={1}
        >
          <box justifyContent="center" alignItems="center">
            <ascii-font font="block" text={title} marginBottom={1} />
            <text attributes={TextAttributes.BOLD}>Select your stage !</text>
            <text
              attributes={TextAttributes.UNDERLINE}
              marginTop={1}
              marginBottom={1}
            >
              Press Esc to back to the main menu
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
                showDescription={false}
                onSelect={(_, option) => {
                  updateStage(option?.value);
                  nestedNavigate("stage");
                }}
                options={bigChallenge.map((challenge) => {
                  return {
                    name: `Satge ${challenge.levelNumber}`,
                    description: "",
                    value: challenge.levelNumber,
                  };
                })}
                style={{ flexGrow: 1 }}
              />
            </box>
          </box>
        </box>
      );
  }
};

export default ChallengeLevel;
