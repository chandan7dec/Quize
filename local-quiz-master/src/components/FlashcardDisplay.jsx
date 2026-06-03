export function FlashcardDisplay({ card, isFlipped, onFlip }) {
  return (
    <div className={`flashcard-container ${isFlipped ? 'flipped' : ''}`} onClick={onFlip}>
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <small style={{ color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '1px' }}>Question</small>
          <p style={{ fontSize: '18px', marginTop: '10px', fontWeight: '500' }}>{card.question}</p>
        </div>
        <div className="flashcard-back">
          <small style={{ color: '#10b981', textTransform: 'uppercase', letterSpacing: '1px' }}>Correct Fact</small>
          <p style={{ fontSize: '16px', marginTop: '10px' }}>{card.answer}</p>
        </div>
      </div>
    </div>
  );
}
