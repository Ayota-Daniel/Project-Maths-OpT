import { useState } from "react";
import type { Level } from "../utils/types";
import { evaluateExpression, ExpressionError } from "../utils/api";
import { bonusPoint } from "../utils/lib";

const Stage = ({
  challenge,
  title,
  score,
  updateScore,
  updateStage,
}: {
  challenge: Level;
  title: string;
  score: number;
  updateScore: (score: number) => void;
  updateStage: (stage: number) => void;
}) => {
  const [ouputValue, setOuputValue] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState("");
  return (
    <box justifyContent="flex-start" flexGrow={1} padding={2}>
      <box alignItems="center" margin={1}>
        <ascii-font font="block" text={title} marginBottom={1} />
        <ascii-font
          font="tiny"
          text={`Your current score : ${score}`}
          marginBottom={1}
        />
      </box>
      <box alignItems="flex-end" margin={1}>
        <text>{`Give the shortest way to have ${challenge.question}.`}</text>
      </box>
      <box alignItems="flex-start" flexGrow={1}>
        {challenge.constraints.map((constraint, index) => (
          <text margin={2}>{`${index + 1} - ${constraint}`}</text>
        ))}
        {result ? (
          <text fg="#DE4C1F" margin={2}>
            {result}
          </text>
        ) : (
          <text>Waiting your answer... </text>
        )}
      </box>
      <box alignItems="center">
        <input
          focused
          placeholder="Your answer"
          backgroundColor="#1FA8DE"
          width={60}
          padding={1}
          marginBottom={1}
          value={inputValue}
          onChange={(value) => {
            try {
              if (!value.includes(challenge.factorX.toString())) {
                setResult("Your answer must at least have one instance of 3");
                return;
              }
              setInputValue(value);
              const result = evaluateExpression(value, [3, 5, 7]);
              if (
                result === evaluateExpression(challenge.solution[0]!, [3, 5, 7])
              ) {
                updateScore(
                  score +
                    challenge.scrore +
                    bonusPoint(
                      challenge.levelNumber,
                      challenge.solution[0] ? challenge.solution[0].length : 0,
                      value ? value.length : 0,
                    ),
                );
                updateStage(challenge.levelNumber + 1);
                setOuputValue("");
                setResult("");
                setInputValue("");
              } else {
                setResult("Invalid Result");
                setOuputValue(result.toString());
              }
            } catch (e) {
              if (e instanceof ExpressionError) {
                setResult(`[${e.type}] ${e.message}`);
              }
            }
          }}
        />
        <text>{ouputValue ? ouputValue : "0"}</text>
      </box>
    </box>
  );
};

export default Stage;
