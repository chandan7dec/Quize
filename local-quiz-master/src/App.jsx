import { useState } from 'react';
import './App.css';
import { QuizForm } from './components/QuizForm';
import { FlashcardDisplay } from './components/FlashcardDisplay';
import { RecallInput } from './components/RecallInput';
import { GradingResult } from './components/GradingResult';
import { QuizProgress, QuizHeader } from './components/QuizProgress';
import { FinalScore } from './components/FinalScore';
import { useLLMFlashcards, useLLMGrading } from './hooks/useLLM';

function App() {
  const [topic, setTopic] = useState('');
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [grading, setGrading] = useState('');
  const [scores, setScores] = useState([]);
  const [quizComplete, setQuizComplete] = useState(false);

  const { generateFlashcards: generateCards, loading: cardLoading } = useLLMFlashcards();
  const { gradeAnswer, loading: gradeLoading } = useLLMGrading();

  // Generate flashcards from topic
  const handleGenerateFlashcards = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    try {
      const parsedCards = await generateCards(topic);
      setCards(parsedCards);
      setCurrentIndex(0);
      setIsFlipped(false);
      setGrading('');
      setScores([]);
      setQuizComplete(false);
    } catch (error) {
      alert(error.message);
    }
  };

  // Check user's answer
  const handleCheckAnswer = async () => {
    if (!userAnswer.trim()) return;

    try {
      const currentCard = cards[currentIndex];
      const { gradingText, score } = await gradeAnswer(currentCard.answer, userAnswer);
      setGrading(gradingText);
      setIsFlipped(true);
      setScores([...scores, score]);
    } catch (error) {
      alert(error.message);
    }
  };

  // Move to next question or complete quiz
  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
      setUserAnswer('');
      setGrading('');
    } else {
      setQuizComplete(true);
    }
  };

  // Reset quiz
  const handleResetQuiz = () => {
    setTopic('');
    setCards([]);
    setCurrentIndex(0);
    setIsFlipped(false);
    setUserAnswer('');
    setGrading('');
    setScores([]);
    setQuizComplete(false);
  };

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '40px auto', 
      padding: '0 20px', 
      fontFamily: 'sans-serif'
    }}>
      <h1 style={{ 
        textAlign: 'center', 
        color: '#1e3a8a',
        fontSize: 'clamp(24px, 8vw, 32px)',
        margin: '20px 0 10px 0'
      }}>🤖 Local Flashcard AI</h1>
      <p style={{ 
        textAlign: 'center', 
        color: '#64748b',
        fontSize: 'clamp(12px, 4vw, 14px)',
        margin: '0 0 30px 0'
      }}>Connected to llama.cpp @ 192.168.29.60</p>

      {/* Quiz Form Section */}
      <QuizForm 
        topic={topic}
        onTopicChange={setTopic}
        onSubmit={handleGenerateFlashcards}
        isLoading={cardLoading}
      />

      {/* Quiz Content Section */}
      {cards.length > 0 && !quizComplete && (
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          gap: 'clamp(12px, 4vw, 20px)', 
          marginTop: 'clamp(20px, 5vw, 40px)',
          padding: '0 10px',
          boxSizing: 'border-box'
        }}>
          <QuizHeader currentIndex={currentIndex} totalCards={cards.length} />
          
          <FlashcardDisplay 
            card={cards[currentIndex]}
            isFlipped={isFlipped}
            onFlip={() => setIsFlipped(!isFlipped)}
          />

          <RecallInput 
            userAnswer={userAnswer}
            onAnswerChange={setUserAnswer}
            onSubmit={handleCheckAnswer}
            isLoading={gradeLoading}
          />

          <GradingResult grading={grading} />

          <QuizProgress 
            currentIndex={currentIndex}
            totalCards={cards.length}
            onNext={handleNext}
            hasGrading={!!grading}
            isLastCard={currentIndex === cards.length - 1}
          />
        </div>
      )}

      {/* Final Score Section */}
      {quizComplete && (
        <div style={{ marginTop: '40px' }}>
          <FinalScore scores={scores} onReset={handleResetQuiz} />
        </div>
      )}
    </div>
  );
}

export default App;