import { useState } from "react";
import PlayerChoice from "./PlayerChoice";
import ResultDisplay from "./ResultDisplay";

function Game() {
  const options = [
    { id: 1, name: "rock", beats: ["scissors", "lizard"] },
    { id: 2, name: "paper", beats: ["rock", "spock"] },
    { id: 3, name: "scissors", beats: ["paper", "lizard"] },
    { id: 4, name: "spock", beats: ["scissors", "rock"] },
    { id: 5, name: "lizard", beats: ["spock", "paper"] },
  ];
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");

  const handlePlayerChoice = (choice: string) => {
    setPlayerChoice(choice);
    const randomChoice = options[Math.floor(Math.random() * options.length)];
    setComputerChoice(randomChoice.name);
    determineWinner(choice, randomChoice.name);
  };

  const determineWinner = (human: string, random: string) => {
    const playerOption = options.find((e) => e.name === human);
    if (human === random) {
      setResult("Draw");
    } else if (playerOption?.beats.includes(random)) {
      setResult("You Win");
    } else {
      setResult("You lost");
    }
  };

  return (
    <section className="bg-slate-900 text-white min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col items-center justify-center space-y-8 max-w-lg w-full">
        <h1 className="text-4xl font-extrabold text-teal-400 mb-6">
          Rock Paper Scissors Lizard and Spock
        </h1>
        <PlayerChoice options={options} onChoiceMade={handlePlayerChoice} />
        <ResultDisplay
          playerChoice={playerChoice}
          computerChoice={computerChoice}
          result={result}
        />
      </div>
    </section>
  );
}

export default Game;
