export function QuizProgress({ currentIndex, totalCards, onNext, hasGrading, isLastCard }) {
  if (!hasGrading) return null;

  return (
    <button 
      onClick={onNext} 
      style={{ 
        alignSelf: 'center',
        padding: '12px 24px', 
        backgroundColor: '#10b981', 
        color: '#fff', 
        border: 'none', 
        borderRadius: '8px', 
        cursor: 'pointer',
        fontSize: 'clamp(14px, 4vw, 16px)',
        fontWeight: '600',
        minHeight: '44px',
        minWidth: '200px',
        transition: 'all 0.2s ease'
      }}
    >
      {isLastCard ? '✓ View Final Score' : 'Next Question →'}
    </button>
  );
}

export function QuizHeader({ currentIndex, totalCards }) {
  return (
    <p style={{ 
      fontWeight: 'bold', 
      color: '#64748b',
      fontSize: 'clamp(12px, 4vw, 14px)',
      margin: '10px 0'
    }}>
      Card {currentIndex + 1} of {totalCards}
    </p>
  );
}
