import { useEffect } from 'react'
import Hero from '../components/Hero'
import Work from '../components/Work'
import Content from '../components/Content'
import Contact from '../components/Contact'

const TITLE = 'Alif Ramdani'

function Home() {
  useEffect(() => {
    document.title = TITLE
  }, [])

  return (
    <>
      <Hero />
      <Content />
      <Work />
      <Contact />
    </>
  )
}

export default Home
