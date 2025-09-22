type Props = {
  playerChoice: string;
  computerChoice: string;
  result: string;
};

const ResultDisplay = ({ playerChoice, computerChoice, result }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-8 text-center">
      {(playerChoice || computerChoice) && (
        <div className="flex justify-between items-start w-full max-w-sm px-4">
          <div className="flex flex-col items-center gap-2">
            <p className="text-lg text-blue-300 font-semibold">Tú elegiste:</p>
            <span className="capitalize text-2xl font-bold">
              {playerChoice}
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <p className="text-lg text-red-300 font-semibold">Comp. eligió:</p>
            <span className="capitalize text-2xl font-bold">
              {computerChoice}
            </span>
          </div>
        </div>
      )}

      {result && (
        <h2
          className={`text-5xl font-extrabold mt-6
          ${
            result === "You Win"
              ? "text-green-400"
              : result === "You lost"
              ? "text-red-500"
              : "text-yellow-400"
          }`}
        >
          {result}
        </h2>
      )}
    </div>
  );
};

export default ResultDisplay;
