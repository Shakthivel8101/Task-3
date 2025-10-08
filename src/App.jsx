import { Link, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-gray-50">
        <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
          <Link to="/" className="text-xl font-bold text-indigo-600">MyApp</Link>
          <div className="space-x-4">
            <Link className="text-gray-700 hover:text-indigo-600" to="/">Home</Link>
            <Link className="text-gray-700 hover:text-indigo-600" to="/about">About</Link>
            <Link className="text-gray-700 hover:text-indigo-600" to="/services">Services</Link>
            <Link className="text-gray-700 hover:text-indigo-600" to="/contact">Contact</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-t text-center text-sm text-gray-500 p-4">
        React Router + Tailwind demo
      </footer>
    </div>
  )
}

export default App
