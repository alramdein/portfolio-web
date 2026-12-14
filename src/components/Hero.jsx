import personalData from '../data/personal.json'
import skillsData from '../data/skills.json'
import { GithubIcon, LinkedinIcon, MailIcon, PenIcon, PinIcon, YoutubeIcon } from './Icons'
import './Hero.css'

const SOCIALS = [
  { key: 'github', label: 'GitHub', Icon: GithubIcon },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedinIcon },
  { key: 'youtube', label: 'YouTube', Icon: YoutubeIcon },
  { key: 'blog', label: 'Blog', Icon: PenIcon },
]

function Hero() {
  const { name, role, description, expertise, avatar, contact, social } = personalData

  return (
    <section className="hero" id="home">
      <div className="card">
        <img className="card-avatar" src={avatar} alt={name} width="88" height="88" />

        <h1 className="card-name">{name}</h1>
        <p className="card-role">
          {role}
          <span className="card-sep" aria-hidden="true">·</span>
          <PinIcon /> {contact.location}
        </p>

        <p className="card-bio">{description}</p>

        <dl className="card-expertise">
          {expertise.map(item => (
            <div className="card-skill" key={item.area}>
              <dt>{item.area}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="card-stack" aria-label="Daily stack">
          {skillsData.map(skill => (
            <img key={skill.name} src={skill.logo} alt={skill.name} title={skill.name} loading="lazy" />
          ))}
        </div>

        <div className="card-actions">
          <a href={`mailto:${contact.email}`} className="btn btn-primary">
            <MailIcon />
            <span>Email me</span>
          </a>
          <div className="card-socials">
            {SOCIALS.map(item => (
              <a key={item.key} href={social[item.key]} target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label}>
                <item.Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
