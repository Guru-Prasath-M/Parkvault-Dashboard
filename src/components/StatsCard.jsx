function StatsCard({ number, title, color }) {
  return (
    <div className={`stats-card ${color}`}>

      <h1>{number}</h1>

      <p>{title}</p>

    </div>
  );
}

export default StatsCard;