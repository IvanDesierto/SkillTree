import { roadmaps } from '../data/roadmaps'

function GrowthMap() {
  return (
    <div>
      <h1>Growth Map</h1>
      <p>Manage your learning paths and track your skill development.</p>

      <div>
        {roadmaps.map((roadmap) => (
          <div key={roadmap.id}>
            <h2>{roadmap.title}</h2>
            <p>{roadmap.description}</p>

            <h3>Skills</h3>

            {roadmap.skills.map((skill) => (
              <p key={skill.id}>
                {skill.name} — {skill.status}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default GrowthMap