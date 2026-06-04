export function GradingResult({ grading }) {
  if (!grading) return null;

  return (
    <div style={{ 
      backgroundColor: '#eff6ff', 
      padding: 'clamp(12px, 3vw, 15px)', 
      borderRadius: '8px', 
      borderLeft: '4px solid #3b82f6', 
      width: '100%', 
      boxSizing: 'border-box',
      margin: '0 10px'
    }}>
      <h4 style={{ 
        margin: '0 0 8px 0', 
        color: '#1e40af',
        fontSize: 'clamp(13px, 4vw, 15px)'
      }}>🤖 AI Evaluation:</h4>
      <p style={{ 
        margin: 0, 
        fontSize: 'clamp(12px, 3vw, 14px)', 
        color: '#1e3a8a', 
        lineHeight: '1.5',
        wordWrap: 'break-word'
      }}>{grading}</p>
    </div>
  );
}
