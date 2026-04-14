import About from '../components/About'
import ChromaGrid from '../components/ChromaGrid'
import Footer from '../components/Footer'
import MarqueeText from '../components/MarqueeText'
import { portfolioProjects } from '../data/projects'

function HomePage() {
  return (
    <>
      <main>
        <MarqueeText />
        <About/>
      
        
        <section className="home-work" id="work">
          <ChromaGrid
            items={portfolioProjects}
          />
        </section>
      </main>
      <Footer />
    </>
  )
}

export default HomePage
