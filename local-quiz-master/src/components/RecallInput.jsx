export function RecallInput({ userAnswer, onAnswerChange, onSubmit, isLoading }) {
  return (
    <div style={{ width: '100%', marginTop: '30px' }}>
      <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#334155' }}>
        Type Your Active Recall Answer:
      </label>
      <textarea 
        rows="2"
        value={userAnswer}
        onChange={(e) => onAnswerChange(e.target.value)}
        placeholder="Test your memory here before flipping..."
        style={{ 
          width: '100%', 
          padding: '10px', 
          borderRadius: '8px', 
          border: '1px solid #cbd5e1', 
          boxSizing: 'border-box' 
        }}
      />
      <button 
        onClick={onSubmit} 
        disabled={isLoading || !userAnswer.trim()} 
        style={{ 
          width: '100%', 
          marginTop: '8px', 
          padding: '10px', 
          backgroundColor: '#0f172a', 
          color: '#fff', 
          border: 'none', 
          borderRadius: '8px', 
          cursor: 'pointer',
          opacity: (isLoading || !userAnswer.trim()) ? 0.5 : 1
        }}
      >
        {isLoading ? 'AI Grading your answer...' : 'Submit & Compare with AI'}
      </button>
    </div>
  );
}
