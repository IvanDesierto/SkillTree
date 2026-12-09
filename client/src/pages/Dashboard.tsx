import StatCard from '../components/ui/StatCard'

const stats = [
    {
        title: "Active Roadmaps",
        value: 5,
        description: "Number of roadmaps you are currently working on."
    },
    {
        title: "Skills in Progress",
        value: 12,
        description: "Skills you're developing."
    },
    {
        title: "Achievements",
        value: 8,
        description: "Achievements you've unlocked."
    },
    {
        title: "Overall Progress",
        value: 67,
        description: "Your overall progress across all roadmaps."
    }
]

function Dashboard() {
    return (
        <div className="dashboard">
            <header className="dashboard-header"> 
                <div>
                    <h1>Overview</h1>
                    <p>Welcome back! Here's an overview of your growth.</p>
                </div>
            </header>
            
            <section className="stats-grid">
                {stats.map((stat) => (
                    <StatCard
                        key={stat.title}
                        title={stat.title}
                        value={stat.value}
                        description={stat.description}
                    />
                ))}

                        
            </section>
        </div>
    );
}
    export default Dashboard
