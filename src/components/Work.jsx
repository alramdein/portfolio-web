import { Link } from 'react-router-dom'
import portfolioData from '../data/portfolio.json'
import Reveal from './Reveal'
import { ArrowIcon } from './Icons'
import './Work.css'

function Work() {
  return (
    <section className="section work" id="work">
      <div className="container">
        <Reveal className="section-head">
          <span className="section-eyebrow">Use cases</span>
          <h2 className="section-title">Systems I designed and shipped</h2>
        </Reveal>

        <div className="work-grid">
          {portfolioData.map((project, index) => (
            <Reveal key={project.id} delay={index * 80}>
              <Link to={`/work/${project.slug}`} className="work-card">
                <div className="work-thumb">
                  <img src={project.thumbnail} alt="" loading="lazy" />
                </div>

                <div className="work-body">
                  <span className="work-index">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="work-title">{project.title}</h3>
                  <p className="work-tagline">{project.tagline}</p>

                  <dl className="work-metrics">
                    {project.metrics.slice(0, 2).map(metric => (
                      <div className="work-metric" key={metric.label}>
                        <dt>{metric.value}</dt>
                        <dd>{metric.label}</dd>
                      </div>
                    ))}
                  </dl>

                  <span className="work-cta">
                    Read case study <ArrowIcon />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
