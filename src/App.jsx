
import React, { useState } from "react";
import "./App.css";
import QuestionCard from "./Components/QuestionCard";
import { question } from "./Data/Question.jsx";

const App = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleAnswer = (option) => {
    if (showFeedback) return;

    setSelectedAnswer(option);
    setShowFeedback(true);

    // ✅ Case-insensitive, trims spaces
    if (
      option.trim().toLowerCase() ===
      question[currentQuestion].Answer.trim().toLowerCase()
    ) {
      setScore((prev) => prev + 1);
    }
  };

  const goToNext = () => {
    if (currentQuestion + 1 < question.length) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setIsFinished(true); // ✅ show results at the end
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8 ">
        <h1 className="text-4xl font-bold text-purple-600 mb-2">
          React Quiz App
        </h1>
        <p className="text-gray-400">Test Your Knowledge</p>
      </div>

      <p className="mb-4">Score: {score}</p>

      {!isFinished ? (
        <>
          <QuestionCard
            showFeedback={showFeedback}
            onAnswer={handleAnswer}
            data={question[currentQuestion]}
            current={currentQuestion}
            total={question.length}
            selected={selectedAnswer}
          />

          {showFeedback && (
            <div className="mt-4">
              <button
                className="bg-gradient-to-r from-indigo-900 to-purple-700 py-3 px-6 rounded-lg font-medium shadow-lg cursor-pointer"
                onClick={goToNext}
              >
                {currentQuestion + 1 < question.length
                  ? "Continue"
                  : "See Results"}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">Quiz complete 🎉</h2>
          <p>
            You scored{" "}
            <span className="text-purple-400 font-bold">{score}</span> out of{" "}
            <span>{question.length}</span> —{" "}
            <span className="text-green-400 font-bold">
              {Math.round((score / question.length) * 100)}%
            </span>
          </p>
        </div>
      )}
    </div>
  );
};

export default App;
