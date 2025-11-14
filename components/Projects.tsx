import Image from 'next/image'
import Link from 'next/link'

interface Project {
  meta: string
  status: string
  location: string
}

const projects: Project[] = [
  {
    meta: 'Residential',
    status: 'Application submitted',
    location: 'Woodcote, South Oxfordshire',
  },
  {
    meta: 'Commercial',
    status: 'Sold',
    location: 'Banbury, Oxfordshire',
  },
  {
    meta: 'Residential',
    status: 'Application submitted',
    location: 'Cirencester, Gloucestershire',
  },
]

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-left">
        <h2>Projects</h2>
        <Link className="projects-button" href="#">
          View all projects <Image src="/assets/arrow.svg" alt="arrow" className="button-arrow" width={19} height={16} />
        </Link>
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <article key={index} className="project-card">
            <div className="project-info">
              <p className="project-meta">
                {project.meta} / <span className="project-status">{project.status}</span>
              </p>
              <p className="project-location">{project.location}</p>
            </div>
            <span className="arrow-link">→</span>
          </article>
        ))}
      </div>
    </section>
  )
}

