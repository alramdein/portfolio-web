import personalData from '../data/personal.json'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {personalData.name}</p>
        <p>{personalData.role} · {personalData.contact.location}</p>
      </div>
    </footer>
  )
}

export default Footer
