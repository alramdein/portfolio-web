import { useEffect } from 'react'
import Hero from '../components/Hero'
import Work from '../components/Work'
import Content from '../components/Content'
import Contact from '../components/Contact'

const TITLE = 'Alif Ramdani — Backend Engineer | Distributed & Scalable Systems'

function Home() {
  useEffect(() => {
    document.title = TITLE
  }, [])

  return (
    <>
      <Hero />
      <Work />
      <Content />
      <Contact />
    </>
  )
}

export default Home
