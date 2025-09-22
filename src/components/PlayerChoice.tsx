interface Option {
  id: number;
  name: string;
  beats: string[];
}

interface PlayerChoiceProps {
  options: Option[];
  onChoiceMade: (choice: string) => void;
}

const PlayerChoice = ({ options, onChoiceMade }: PlayerChoiceProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {options.map((option) => (
        <button
          key={option.id}
          className="bg-slate-700 hover:bg-teal-500 text-white font-bold py-3 px-6 rounded-full uppercase transition-colors duration-300"
          onClick={() => onChoiceMade(option.name)}
          title={option.name}
        >
          {option.name}
        </button>
      ))}
    </div>
  );
};

export default PlayerChoice;
