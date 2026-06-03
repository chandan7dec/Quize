export function QuizProgress({ currentIndex, totalCards, onNext, hasGrading, isLastCard }) {
  if (!hasGrading) return null;

  return (
    <button 
      onClick={onNext} 
      style={{ 
        alignSelf: 'flex-end', 
        padding: '10px 20px', 
        backgroundColor: '#10b981', 
        color: '#fff', 
        border: 'none', 
        borderRadius: '8px', 
        cursor: 'pointer' 
      }}
    >
      {isLastCard ? 'View Final Score' : 'Next Question →'}
    </button>
  );
}

export function QuizHeader({ currentIndex, totalCards }) {
  return (
    <p style={{ fontWeight: 'bold', color: '#64748b' }}>
      Card {currentIndex + 1} of {totalCards}
    </p>
  );
}
