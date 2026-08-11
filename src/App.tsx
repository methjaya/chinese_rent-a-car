import { useState } from 'react'
import { LangProvider } from './i18n'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'
import Home from './pages/Home'
import Fleet from './pages/Fleet'
import QuoteForm from './pages/QuoteForm'
import CustomerDashboard from './pages/CustomerDashboard'
import AdminDashboard from './pages/AdminDashboard'

type Page = 'home' | 'fleet' | 'quote' | 'dashboard' | 'admin'

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [isAdmin] = useState(true)

  const navigate = (p: Page) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAuthSuccess = () => {
    setIsLoggedIn(true)
    setShowAuth(false)
  }

  return (
    <LangProvider>
      <div className="min-h-screen flex flex-col" style={{ background: 'var(--background)' }}>
        <Navbar
          currentPage={page}
          onNavigate={navigate}
          isLoggedIn={isLoggedIn}
          onAuthClick={() => setShowAuth(true)}
          onLogout={() => { setIsLoggedIn(false); navigate('home') }}
          isAdmin={isAdmin}
        />

        <main className="flex-1">
          {page === 'home' && <Home onNavigate={navigate} />}
          {page === 'fleet' && <Fleet onNavigate={navigate} />}
          {page === 'quote' && (
            <QuoteForm
              isLoggedIn={isLoggedIn}
              onAuthClick={() => setShowAuth(true)}
              onNavigate={navigate}
            />
          )}
          {page === 'dashboard' && <CustomerDashboard onNavigate={navigate} />}
          {page === 'admin' && <AdminDashboard />}
        </main>

        {page !== 'admin' && <Footer onNavigate={navigate} />}

        {showAuth && (
          <AuthModal
            onClose={() => setShowAuth(false)}
            onSuccess={handleAuthSuccess}
          />
        )}
      </div>
    </LangProvider>
  )
}
