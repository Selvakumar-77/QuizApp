import React from "react";

const QuestionCard = ({
  data,
  onAnswer,
  showFeedback,
  selected,
  current,
  total,
}) => {
  const { question, Options, Answer } = data;

  const getButtonStyle = (option) => {
    if (!showFeedback) {
      return "bg-indigo-600 hover:bg-indigo-500 hover:scale-105";
    }
    if (option.trim().toLowerCase() === Answer.trim().toLowerCase())
      return "bg-emerald-600"; 
    if (option === selected) return "bg-rose-600"; 
    return "bg-gray-600";
  };

  return (
    <div className="bg-gray-800 text-black p-6 rounded-2xl shadow-lg w-full max-w-xl border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium text-gray-400">
          Question {current + 1} of {total}
        </h2>
        <span className="text-sm bg-gray-600 px-3 py-1 rounded-full">
          {Math.round(((current + 1) / total) * 100)}% complete
        </span>
      </div>

      <p className="text-white text-xl font-medium mb-6">{question}</p>

      <div className="grid gap-3">
        {Options.map((option, index) => (
          <button
            key={index}
            className={`${getButtonStyle(
              option
            )} text-left px-4 py-3 cursor-pointer rounded-lg`}
            onClick={() => onAnswer(option)}
            disabled={showFeedback}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
