export function RecallInput({ userAnswer, onAnswerChange, onSubmit, isLoading }) {
  return (
    <div style={{ width: '100%', marginTop: '30px', padding: '0 10px', boxSizing: 'border-box' }}>
      <label style={{ 
        display: 'block', 
        marginBottom: '8px', 
        fontWeight: '600', 
        color: '#334155',
        fontSize: 'clamp(12px, 4vw, 14px)'
      }}>
        Type Your Active Recall Answer:
      </label>
      <textarea 
        rows="3"
        value={userAnswer}
        onChange={(e) => onAnswerChange(e.target.value)}
        placeholder="Test your memory here before flipping..."
        style={{ 
          width: '100%', 
          padding: '12px', 
          borderRadius: '8px', 
          border: '1px solid #cbd5e1', 
          boxSizing: 'border-box',
          fontSize: 'clamp(14px, 4vw, 16px)',
          fontFamily: 'inherit',
          minHeight: '80px',
          resize: 'vertical'
        }}
      />
      <button 
        onClick={onSubmit} 
        disabled={isLoading || !userAnswer.trim()} 
        style={{ 
          width: '100%', 
          marginTop: '12px', 
          padding: '14px', 
          backgroundColor: '#0f172a', 
          color: '#fff', 
          border: 'none', 
          borderRadius: '8px', 
          cursor: 'pointer',
          opacity: (isLoading || !userAnswer.trim()) ? 0.5 : 1,
          fontSize: 'clamp(12px, 4vw, 16px)',
          fontWeight: '600',
          minHeight: '44px',
          transition: 'all 0.2s ease'
        }}
      >
        {isLoading ? 'AI Grading your answer...' : 'Submit & Compare with AI'}
      </button>
    </div>
  );
}
