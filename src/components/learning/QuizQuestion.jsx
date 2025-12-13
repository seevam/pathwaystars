import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './QuizQuestion.css';

const QuizQuestion = ({ question, options, correctAnswer, onAnswer }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (option) => {
    if (showResult) return;

    setSelectedAnswer(option);
    setShowResult(true);

    const isCorrect = option === correctAnswer;

    setTimeout(() => {
      onAnswer(isCorrect);
    }, 2000);
  };

  const getOptionClass = (option) => {
    if (!showResult) return 'quiz-option';
    if (option === correctAnswer) return 'quiz-option quiz-option-correct';
    if (option === selectedAnswer) return 'quiz-option quiz-option-incorrect';
    return 'quiz-option';
  };

  return (
    <div className="quiz-question">
      <h4 className="quiz-question-text">{question}</h4>
      <ul className="quiz-options">
        {options.map((option, index) => (
          <motion.li
            key={index}
            className={getOptionClass(option)}
            onClick={() => handleOptionClick(option)}
            whileHover={!showResult ? { scale: 1.02 } : {}}
            whileTap={!showResult ? { scale: 0.98 } : {}}
          >
            {option}
          </motion.li>
        ))}
      </ul>
      {showResult && (
        <motion.div
          className={`quiz-feedback ${selectedAnswer === correctAnswer ? 'correct' : 'incorrect'}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {selectedAnswer === correctAnswer
            ? '🎉 Correct! Well done!'
            : `❌ Not quite. The correct answer is "${correctAnswer}".`}
        </motion.div>
      )}
    </div>
  );
};

export default QuizQuestion;
