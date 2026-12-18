interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
}  

function StatCard({ title, value, description }: StatCardProps) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <p className="stat-value">{value}{title === "Overall Progress" ? "%" : ""}</p>
      <p className="stat-description">{description}</p>
    </div>
  );
}

export default StatCard;