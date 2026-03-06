import { ThemeProvider } from './context/ThemeContext'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgressBar from './components/ScrollProgressBar'
import BackToTop from './components/BackToTop'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#0a0a0a] dark:bg-white transition-colors duration-300">
        <ScrollProgressBar />
        <Header />
        <Hero />
        <About />
        <Projects />
        <Contact />
        <Footer />
        <BackToTop />
      </div>
    </ThemeProvider>
  )
}

export default App
