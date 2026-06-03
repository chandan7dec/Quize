export function QuizForm({ topic, onTopicChange, onSubmit, isLoading }) {
  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', gap: '10px', margin: '20px 0' }}>
      <input 
        type="text" 
        placeholder="Enter topic (e.g., Docker Networks, React Hooks)..." 
        value={topic}
        onChange={(e) => onTopicChange(e.target.value)}
        disabled={isLoading}
        style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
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
          cursor: 'pointer' 
        }}
      >
        {isLoading ? 'Generating...' : 'Generate Quiz'}
      </button>
    </form>
  );
}
