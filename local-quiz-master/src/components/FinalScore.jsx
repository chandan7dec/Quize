export function FinalScore({ scores, onReset }) {
  const averageScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b) / scores.length) : 0;

  return (
    <div style={{ 
      width: '100%', 
      backgroundColor: '#ecfdf5', 
      padding: 'clamp(20px, 5vw, 30px)', 
      borderRadius: '12px', 
      textAlign: 'center', 
      border: '2px solid #10b981',
      boxSizing: 'border-box'
    }}>
      <h2 style={{ 
        color: '#047857', 
        fontSize: 'clamp(24px, 7vw, 28px)', 
        margin: '0 0 20px 0' 
      }}>🎉 Quiz Complete!</h2>
      
      <div style={{ 
        backgroundColor: '#fff', 
        padding: 'clamp(15px, 4vw, 20px)', 
        borderRadius: '8px', 
        marginBottom: '20px' 
      }}>
        <p style={{ 
          fontSize: 'clamp(12px, 3vw, 14px)', 
          color: '#666', 
          margin: '0 0 10px 0' 
        }}>Your Average Score</p>
        <p style={{ 
          fontSize: 'clamp(36px, 12vw, 48px)', 
          fontWeight: 'bold', 
          color: '#10b981', 
          margin: '0' 
        }}>
          {averageScore}%
        </p>
        <p style={{ 
          fontSize: 'clamp(11px, 3vw, 12px)', 
          color: '#999', 
          margin: '10px 0 0 0' 
        }}>
          {scores.length} question{scores.length !== 1 ? 's' : ''} answered
        </p>
      </div>

      <div style={{ 
        marginBottom: '20px', 
        fontSize: 'clamp(12px, 3vw, 14px)', 
        color: '#334155',
        wordWrap: 'break-word'
      }}>
        <p style={{ margin: '5px 0' }}>Individual Scores: {scores.join(', ')}%</p>
      </div>

      <button 
        onClick={onReset} 
        style={{ 
          padding: 'clamp(10px, 3vw, 12px) clamp(20px, 5vw, 30px)', 
          backgroundColor: '#10b981', 
          color: '#fff', 
          border: 'none', 
          borderRadius: '8px', 
          cursor: 'pointer', 
          fontSize: 'clamp(14px, 4vw, 16px)', 
          fontWeight: '600',
          minHeight: '44px',
          transition: 'all 0.2s ease'
        }}
      >
        Start New Quiz
      </button>
    </div>
  );
}
