import StatCard from '../components/ui/StatCard'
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
                <StatCard 
                title="Active Roadmaps"
                value={5}
                description="Number of roadmaps you are currently working on."
                />
                
                <StatCard
                title="Skills in Progress"
                value="12"
                description="Skills you're developing."
                />
                
                <StatCard
                title="Achievements"
                value="8"
                description="Achievements you've unlocked."
                />

                <StatCard
                title="Overall Progress"
                value="67%"
                description="Your overall progress across all roadmaps."
                />
            </section>
        </div>

    )
}

export default Dashboard