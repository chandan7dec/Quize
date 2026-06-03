export function FinalScore({ scores, onReset }) {
  const averageScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b) / scores.length) : 0;

  return (
    <div style={{ 
      width: '100%', 
      backgroundColor: '#ecfdf5', 
      padding: '30px', 
      borderRadius: '12px', 
      textAlign: 'center', 
      border: '2px solid #10b981' 
    }}>
      <h2 style={{ color: '#047857', fontSize: '28px', margin: '0 0 20px 0' }}>🎉 Quiz Complete!</h2>
      
      <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
        <p style={{ fontSize: '14px', color: '#666', margin: '0 0 10px 0' }}>Your Average Score</p>
        <p style={{ fontSize: '48px', fontWeight: 'bold', color: '#10b981', margin: '0' }}>
          {averageScore}%
        </p>
        <p style={{ fontSize: '12px', color: '#999', margin: '10px 0 0 0' }}>
          {scores.length} question{scores.length !== 1 ? 's' : ''} answered
        </p>
      </div>

      <div style={{ marginBottom: '20px', fontSize: '14px', color: '#334155' }}>
        <p style={{ margin: '5px 0' }}>Individual Scores: {scores.join(', ')}%</p>
      </div>

      <button 
        onClick={onReset} 
        style={{ 
          padding: '12px 30px', 
          backgroundColor: '#10b981', 
          color: '#fff', 
          border: 'none', 
          borderRadius: '8px', 
          cursor: 'pointer', 
          fontSize: '16px', 
          fontWeight: '600' 
        }}
      >
        Start New Quiz
      </button>
    </div>
  );
}
