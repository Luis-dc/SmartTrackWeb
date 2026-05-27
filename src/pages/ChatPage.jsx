import { useEffect, useState } from 'react'
import ChatWindow from '../components/ChatWindow'
import QuickActions from '../components/QuickActions'
import { sendBotMessage } from '../services/botApi'
import { getOrCreateSession, resetSession } from '../utils/session'
import { clearAuth } from '../utils/auth'

function ChatPage({
  user,
  onLogout,
  embedded = false,
  hideLogoutButton = false,
  hideUserMeta = false
}) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [suggested, setSuggested] = useState(['1', '2', '3', 'menu'])
  const [session, setSession] = useState(getOrCreateSession())

  function addMessage(role, text, links = []) {
    const newMessage = {
      id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      role,
      text,
      links
    }

    setMessages((prev) => [...prev, newMessage])
  }

  async function handleSend(customText) {
    const textToSend = (customText ?? input).trim()
    if (!textToSend || loading) return

    addMessage('user', textToSend)
    setInput('')
    setLoading(true)

    try {
      const data = await sendBotMessage({
        channel: 'WEB',
        userId: String(user.id),
        userName: user.name,
        conversationId: session.conversationId,
        text: textToSend,
        payload: {}
      })

      const links =
        data.actions?.filter((item) => item.type === 'url').map((item) => ({
          label: item.label,
          url: item.url
        })) || []

      addMessage('bot', data.text || 'Sin respuesta del bot', links)
      setSuggested(data.suggested || [])
    } catch (error) {
      if (error.code === 'SESSION_EXPIRED') return
      addMessage('bot', 'Ocurrió un error al comunicarse con el bot.')
    } finally {
      setLoading(false)
    }
  }

  async function loadWelcome(currentSession) {
    setLoading(true)

    try {
      const data = await sendBotMessage({
        channel: 'WEB',
        userId: String(user.id),
        userName: user.name,
        conversationId: currentSession.conversationId,
        text: 'menu',
        payload: {}
      })

      const links =
        data.actions?.filter((item) => item.type === 'url').map((item) => ({
          label: item.label,
          url: item.url
        })) || []

      setMessages([
        {
          id: `bot-welcome-${Date.now()}`,
          role: 'bot',
          text: data.text || 'Bienvenido a SmartTrack',
          links
        }
      ])

      setSuggested(data.suggested || [])
    } catch (error) {
      if (error.code === 'SESSION_EXPIRED') return

      setMessages([
        {
          id: `bot-error-${Date.now()}`,
          role: 'bot',
          text: 'No se pudo cargar el menú inicial.'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleResetConversation() {
    const newSession = resetSession()
    setSession(newSession)
    setMessages([])
    setSuggested(['1', '2', '3', 'menu'])
  }

  function handleLogout() {
    clearAuth()
    onLogout()
  }

  useEffect(() => {
    loadWelcome(session)
  }, [session])

  function handleSubmit(e) {
    e.preventDefault()
    handleSend()
  }

  const showLogoutButton = !hideLogoutButton

  return (
    <div className={`smart-chat-page ${embedded ? 'smart-chat-embedded' : 'smart-chat-standalone'}`}>
      <section className="smart-chat-shell">
        <header className="smart-chat-header">
          <div className="smart-chat-header-top">
            <div className="smart-chat-title-block">
              <h1>SmartTrack Bot</h1>
              <p>Canal web de consulta inicial</p>
            </div>

            {!hideUserMeta && (
              <div className="smart-chat-user">
                <span>{user.name}</span>
                <strong>{user.role}</strong>
              </div>
            )}
          </div>

          <div className="smart-chat-header-actions">
            <button
              type="button"
              className="smart-chat-btn smart-chat-btn-light"
              onClick={handleResetConversation}
            >
              Nueva conversación
            </button>

            {showLogoutButton && (
              <button
                type="button"
                className="smart-chat-btn smart-chat-btn-outline"
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            )}
          </div>
        </header>

        <main className="smart-chat-body">
          <ChatWindow messages={messages} />
        </main>

        <footer className="smart-chat-composer">
          <QuickActions
            actions={suggested}
            onSelect={handleSend}
            disabled={loading}
          />

          <form onSubmit={handleSubmit} className="smart-chat-form">
            <input
              type="text"
              className="smart-chat-input"
              placeholder="Escribe un mensaje..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />

            <button
              type="submit"
              className="smart-chat-send"
              disabled={loading}
            >
              {loading ? '...' : 'Enviar'}
            </button>
          </form>
        </footer>

        <div className="smart-chat-footer-meta">
          <span>Canal: WEB</span>
          <span>Sesión: {session.conversationId}</span>
        </div>
      </section>
    </div>
  )
}

export default ChatPage