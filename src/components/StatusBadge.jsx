function StatusBadge({ text, type }) {
  return (
    <button className={`status-btn ${type}`}>
      {text}
    </button>
  );
}

export default StatusBadge;