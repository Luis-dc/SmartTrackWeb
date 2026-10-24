import { useEffect, useMemo, useState } from 'react'
import LoginPage from './pages/LoginPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import ChatPage from './pages/ChatPage'
import GestionesPage from './pages/GestionesPage'
import ImportPage from './pages/ImportPage'
import MainLayout from './layouts/MainLayout'
import { clearAuth, getUser, isAuthenticated } from './utils/auth'
import AnalisisEpinPage from './pages/AnalisisEpinPage'
import TendenciasPage from './pages/TendenciasPage'
import PrediccionPage from './pages/PrediccionPage'
import UsuariosPage from './pages/UsuariosPage'

const GESTIONES_ACTIVAS =
  String(import.meta.env.VITE_GESTIONES_ENABLED || '').trim().toLowerCase() === 'true'

const PREDICCION_ACTIVA = 
  String(import.meta.env.VITE_PREDICTION_ENABLED || '').trim().toLowerCase() === 'true'

function App() {
  const [authenticated, setAuthenticated] = useState(isAuthenticated())
  const [user, setUser] = useState(getUser())
  const [activeView, setActiveView] = useState('chat')
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const [publicPath, setPublicPath] = useState(window.location.pathname)

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    function handlePopState() {
      setPublicPath(window.location.pathname)
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  useEffect(() => {
    function handleAuthLogout() {
      clearAuth()
      setUser(null)
      setAuthenticated(false)
      setActiveView('chat')
      navigatePublic('/')
    }

    window.addEventListener('auth:logout', handleAuthLogout)

    return () => {
      window.removeEventListener('auth:logout', handleAuthLogout)
    }
  }, [])

  function navigatePublic(path) {
    window.history.pushState({}, '', path)
    setPublicPath(path)
  }

  function handleLoginSuccess(loggedUser) {
    setUser(loggedUser)
    setAuthenticated(true)
    setActiveView('chat')
    navigatePublic('/')
  }

  function handleLogout() {
    clearAuth()
    setUser(null)
    setAuthenticated(false)
    setActiveView('chat')
    navigatePublic('/')
  }

  const menuItems = useMemo(() => {
    if (!user) return []

    const items = [{ key: 'chat', label: 'Chatbot' }]

    if (user.role === 'SUPERVISOR' || user.role === 'ADMIN') {
      if (GESTIONES_ACTIVAS) {
        items.push({ key: 'gestiones', label: 'Gestiones' })
      }
      items.push({ key: 'analisis-epin', label: 'Análisis EPIN' })
      items.push({ key: 'tendencias', label: 'Tendencias' })
      if (PREDICCION_ACTIVA) {
        items.push({
          key: 'prediccion',
          label: 'Predicción'
        })
      }
      items.push({ key: 'usuarios', label: 'Usuarios' })
    }

    if (user.role === 'ADMIN') {
      items.push({ key: 'importaciones', label: 'Importaciones' })
    }

    return items
  }, [user])

  const pageTitle = useMemo(() => {
    switch (activeView) {
      case 'gestiones':
        return GESTIONES_ACTIVAS ? 'Gestiones' : 'Chatbot'
      case 'analisis-epin':
        return 'Análisis EPIN'
      case 'importaciones':
        return 'Importaciones'
      case 'tendencias':
        return 'Tendencias'
      case 'prediccion':
        return 'Predicción'
      case 'usuarios':
        return 'Usuarios'
      case 'chat':
      default:
        return 'Chatbot'
    }
  }, [activeView])

  function renderView() {
    switch (activeView) {
      case 'gestiones':
        return GESTIONES_ACTIVAS ? <GestionesPage /> : <ChatPage user={user} onLogout={handleLogout} embedded hideLogoutButton hideUserMeta />
      case 'analisis-epin':
        return <AnalisisEpinPage />
      case 'importaciones':
        return <ImportPage user={user} />
      case 'tendencias':
        return <TendenciasPage />
      case 'prediccion':
        return <PrediccionPage />
      case 'usuarios':
        return <UsuariosPage user={user} />
      case 'chat':
      default:
        return (
          <ChatPage
            user={user}
            onLogout={handleLogout}
            embedded
            hideLogoutButton
            hideUserMeta
          />
        )
    }
  }

  if (publicPath === '/forgot-password') {
    return (
      <ForgotPasswordPage
        onBackToLogin={() => navigatePublic('/')}
      />
    )
  }

  if (publicPath === '/reset-password') {
    return (
      <ResetPasswordPage
        onBackToLogin={() => navigatePublic('/')}
      />
    )
  }

  if (!authenticated || !user) {
    return (
      <LoginPage
        onLoginSuccess={handleLoginSuccess}
        onForgotPassword={() => navigatePublic('/forgot-password')}
      />
    )
  }

  if (user.role === 'ER' && activeView === 'chat' && isMobile) {
    return (
      <ChatPage
        user={user}
        onLogout={handleLogout}
        fullScreenEr
      />
    )
  }

  return (
    <MainLayout
      user={user}
      onLogout={handleLogout}
      menuItems={menuItems}
      activeView={activeView}
      onChangeView={setActiveView}
      pageTitle={pageTitle}
    >
      {renderView()}
    </MainLayout>
  )
}

export default App