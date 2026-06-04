export function QuizForm({ topic, onTopicChange, onSubmit, isLoading }) {
  return (
    <form onSubmit={onSubmit} style={{ 
      display: 'flex', 
      gap: '10px', 
      margin: '20px 0',
      flexDirection: 'column'
    }}>
      <input 
        type="text" 
        placeholder="Enter topic (e.g., Docker Networks, React Hooks)..." 
        value={topic}
        onChange={(e) => onTopicChange(e.target.value)}
        disabled={isLoading}
        style={{ 
          flex: 1, 
          padding: '12px', 
          borderRadius: '8px', 
          border: '1px solid #cbd5e1',
          fontSize: 'clamp(14px, 4vw, 16px)',
          minHeight: '44px'
        }}
      />
      <button 
        type="submit" 
        disabled={isLoading} 
        style={{ 
          padding: '12px 20px', 
          borderRadius: '8px', 
          border: 'none', 
          backgroundColor: '#3b82f6', 
          color: '#fff', 
          cursor: 'pointer',
          fontSize: 'clamp(14px, 4vw, 16px)',
          fontWeight: '600',
          minHeight: '44px',
          transition: 'all 0.2s ease'
        }}
      >
        {isLoading ? 'Generating...' : 'Generate Quiz'}
      </button>
    </form>
  );
}
