import React, { useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import QuizQuestion from './QuizQuestion';
import './LessonModal.css';

const LessonModal = ({ isOpen, onClose, topic, onComplete }) => {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);

  if (!topic) return null;

  const handleNext = () => {
    if (currentLessonIndex < topic.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handlePrevious = () => {
    if (showQuiz) {
      setShowQuiz(false);
    } else if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
    }
  };

  const handleQuizAnswer = (isCorrect) => {
    if (isCorrect) {
      setQuizScore(quizScore + 1);
    }
    setAnsweredQuestions([...answeredQuestions, currentLessonIndex]);
  };

  const handleComplete = () => {
    if (onComplete) {
      onComplete(topic.id, quizScore);
    }
    onClose();
    resetModal();
  };

  const resetModal = () => {
    setCurrentLessonIndex(0);
    setShowQuiz(false);
    setQuizScore(0);
    setAnsweredQuestions([]);
  };

  const currentLesson = topic.lessons[currentLessonIndex];

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        onClose();
        resetModal();
      }}
      title={`${topic.icon} ${topic.title}`}
    >
      <div className="lesson-modal-content">
        {!showQuiz ? (
          <div className="lesson-content">
            <h3 className="lesson-title">
              Lesson {currentLessonIndex + 1}: {currentLesson}
            </h3>
            <div className="lesson-body">
              <p>
                This is where the lesson content would appear. In a full implementation,
                this would include:
              </p>
              <ul>
                <li>Interactive diagrams and animations</li>
                <li>Educational videos</li>
                <li>Fun facts and interesting information</li>
                <li>Interactive activities</li>
              </ul>
              <div className="lesson-example">
                <h4>📚 Did You Know?</h4>
                <p>
                  {topic.id === 'solar-system-basics' && currentLessonIndex === 0 &&
                    "The Sun is so big that it contains 99.86% of all the mass in our solar system! It's about 1.3 million times bigger than Earth!"}
                  {topic.id === 'solar-system-basics' && currentLessonIndex === 1 &&
                    "The inner planets (Mercury, Venus, Earth, and Mars) are also called terrestrial planets because they have rocky surfaces, just like Earth!"}
                  {topic.id === 'moon-phases' &&
                    "The same side of the Moon always faces Earth! This is because the Moon rotates at the same rate that it orbits our planet."}
                  {topic.id === 'stars-constellations' &&
                    "Stars don't actually twinkle! The twinkling effect is caused by Earth's atmosphere bending the light from stars as it travels to our eyes."}
                  {!['solar-system-basics', 'moon-phases', 'stars-constellations'].includes(topic.id) &&
                    "Space is an amazing place full of wonder and discovery. Keep exploring to learn more!"}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="quiz-content">
            <h3>🧠 Knowledge Check!</h3>
            <p>Let's see what you've learned!</p>
            <QuizQuestion
              question={`What did you learn about ${topic.title}?`}
              options={[
                'It\'s really interesting!',
                'I learned a lot!',
                'Space is amazing!',
                'All of the above!'
              ]}
              correctAnswer="All of the above!"
              onAnswer={handleQuizAnswer}
            />
            <div className="quiz-score">
              <p>Great job completing this topic!</p>
              <Button variant="primary" onClick={handleComplete}>
                Complete Topic
              </Button>
            </div>
          </div>
        )}

        <div className="lesson-navigation">
          <Button
            variant="secondary"
            onClick={handlePrevious}
            disabled={currentLessonIndex === 0 && !showQuiz}
          >
            Previous
          </Button>

          <span className="step-indicator">
            {!showQuiz
              ? `Lesson ${currentLessonIndex + 1} of ${topic.lessons.length}`
              : 'Quiz Time!'}
          </span>

          {!showQuiz && (
            <Button variant="primary" onClick={handleNext}>
              {currentLessonIndex === topic.lessons.length - 1 ? 'Take Quiz' : 'Next'}
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default LessonModal;
