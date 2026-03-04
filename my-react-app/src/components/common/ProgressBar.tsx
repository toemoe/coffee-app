function ProgressBar({ progress = 50 }) {
  return (
    <div style={{
      width: '100px',
      height: '2px',
      backgroundColor: '#B7B7B7',
      borderRadius: '4px',
      overflow: 'hidden',
    }}>
      <div style={{
        width: `${progress}%`,
        height: '100%',
        backgroundColor: '#000000',
        borderRadius: '4px'
      }} />
    </div>
  );
}

export default ProgressBar;