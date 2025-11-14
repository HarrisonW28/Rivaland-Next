import Header from '../components/Header'
import Services from '../components/Services'
import Feature from '../components/Feature'
import Projects from '../components/Projects'
import News from '../components/News'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="intro">
          <p>
            Riva Land is a privately owned, specialist land promoter. We&apos;re experts at promoting
            land through the planning system, fully committed to a transparent, inclusive process
            that optimises land value.
          </p>
        </section>

        <Services />
        <Feature />
        <Projects />
        <News />
        <Footer />
      </main>
    </>
  )
}

