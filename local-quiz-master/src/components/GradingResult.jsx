export function GradingResult({ grading }) {
  if (!grading) return null;

  return (
    <div style={{ 
      backgroundColor: '#eff6ff', 
      padding: '15px', 
      borderRadius: '8px', 
      borderLeft: '4px solid #3b82f6', 
      width: '100%', 
      boxSizing: 'border-box' 
    }}>
      <h4 style={{ margin: '0 0 5px 0', color: '#1e40af' }}>🤖 AI Evaluation:</h4>
      <p style={{ margin: 0, fontSize: '14px', color: '#1e3a8a', lineHeight: '1.4' }}>{grading}</p>
    </div>
  );
}
