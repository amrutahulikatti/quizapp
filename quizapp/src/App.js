import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const quizData = [
    {
      question: "What is the capital of France?",
      options: ["Berlin", "Madrid", "Paris", "Lisbon"],
      answer: "Paris",
    },
    {
      question: "Which language runs in a browser?",
      options: ["Java", "C", "Python", "JavaScript"],
      answer: "JavaScript",
    },
    {
      question: "What is 2 + 2?",
      options: ["3", "4", "5", "6"],
      answer: "4",
    },
    {
      question: "Which planet is closest to the sun?",
      options: ["Earth", "Mars", "Mercury", "Venus"],
      answer: "Mercury",
    },
    {
      question: "What color is the sky?",
      options: ["Blue", "Green", "Red", "Yellow"],
      answer: "Blue",
    },
    {
      question: "Which animal barks?",
      options: ["Cat", "Dog", "Cow", "Sheep"],
      answer: "Dog",
    },
    {
      question: "What is 10 / 2?",
      options: ["2", "3", "5", "8"],
      answer: "5",
    },
    {
      question: "Which is a fruit?",
      options: ["Carrot", "Potato", "Apple", "Onion"],
      answer: "Apple",
    },
    {
      question: "Which day comes after Monday?",
      options: ["Sunday", "Tuesday", "Friday", "Saturday"],
      answer: "Tuesday",
    },
    {
      question: "How many days in a week?",
      options: ["5", "6", "7", "8"],
      answer: "7",
    },
  ];

  // ✅ Load from localStorage
  const [currentQ, setCurrentQ] = useState(() => {
    return JSON.parse(localStorage.getItem("currentQ")) || 0;
  });

  const [score, setScore] = useState(() => {
    return JSON.parse(localStorage.getItem("score")) || 0;
  });

  const [showScore, setShowScore] = useState(() => {
    return JSON.parse(localStorage.getItem("showScore")) || false;
  });

  // ✅ Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("currentQ", JSON.stringify(currentQ));
    localStorage.setItem("score", JSON.stringify(score));
    localStorage.setItem("showScore", JSON.stringify(showScore));
  }, [currentQ, score, showScore]);

  const handleAnswer = (option) => {
    if (option === quizData[currentQ].answer) {
      setScore((prev) => prev + 1);
    }

    const next = currentQ + 1;
    if (next < quizData.length) {
      setCurrentQ(next);
    } else {
      setShowScore(true);
    }
  };

  // ✅ Reset quiz
  const resetQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowScore(false);
    localStorage.clear();
  };

  return (
    <div className="app">
      <h1>Quiz App</h1>

      {showScore ? (
        <>
          <h2>
            You scored {score} / {quizData.length}
          </h2>
          <button onClick={resetQuiz}>Restart Quiz</button>
        </>
      ) : (
        <>
          <h2>
            Question {currentQ + 1} / {quizData.length}
          </h2>
          <h3>{quizData[currentQ].question}</h3>

          {quizData[currentQ].options.map((opt, i) => (
            <button key={i} onClick={() => handleAnswer(opt)}>
              {opt}
            </button>
          ))}
        </>
      )}
    </div>
  );
}

export default App;