import { library } from '../data/knowledge'

function KnowledgeLibrary() {
    return (
        <div>
            <h1>Knowledge Library</h1>
            <p>Access a curated library of resources to support your learning journey.</p>

            <section>
                {library.map((item) => (
                    <article key={item.id}>
                        <h2>{item.title}</h2>
                        <p>{item.description}</p>
                        <p>Category: {item.category}</p>
                        <a href={item.link} target="_blank" rel="noopener noreferrer">
                            Learn More
                        </a>
                    </article>
                ))}
            </section>
        </div>
    )
}

export default KnowledgeLibrary