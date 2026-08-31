import { useState } from 'react'
import { loginRequest } from '../services/authApi'
import { saveAuth } from '../utils/auth'
import {
  User,
  LockKeyhole,
  Eye,
  EyeOff
} from 'lucide-react'

function LoginPage({ onLoginSuccess, onForgotPassword }) {
  const [form, setForm] = useState({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!form.email.trim() || !form.password.trim()) {
      setError('Ingrese correo y contraseña')
      return
    }

    setLoading(true)

    try {
      const data = await loginRequest({
        email: form.email.trim(),
        password: form.password
      })

      saveAuth(data.token, data.user)
      onLoginSuccess(data.user)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-background-shape login-shape-one"></div>
      <div className="login-background-shape login-shape-two"></div>
      <div className="login-background-shape login-shape-three"></div>
      <div className="login-background-shape login-shape-four"></div>
      <div className="login-background-shape login-shape-five"></div>
  
      <main className="login-container">
        <section className="login-card">
          <div className="login-brand">
            <div className="login-brand-icon">
              <img src="/icnST.png" alt="SmartTrack" />
            </div>
  
            <h1 className="login-brand-title">
              Smart<span>Track</span>
            </h1>
  
            <p className="login-subtitle">
              Iniciar sesión
            </p>
          </div>
  
          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-field">
              <label htmlFor="login-email">
                Correo
              </label>
  
              <div className="login-input-wrapper">
                <User
                  size={20}
                  strokeWidth={1.8}
                  className="login-input-icon"
                />
  
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="correo@ejemplo.com"
                  disabled={loading}
                  autoComplete="email"
                />
              </div>
            </div>
  
            <div className="login-field">
              <label htmlFor="login-password">
                Contraseña
              </label>
  
              <div className="login-input-wrapper">
                <LockKeyhole
                  size={20}
                  strokeWidth={1.8}
                  className="login-input-icon"
                />
  
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  disabled={loading}
                  autoComplete="current-password"
                />
  
                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  disabled={loading}
                  aria-label={
                    showPassword
                      ? 'Ocultar contraseña'
                      : 'Mostrar contraseña'
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} strokeWidth={1.8} />
                  ) : (
                    <Eye size={20} strokeWidth={1.8} />
                  )}
                </button>
              </div>
            </div>
  
            <div className="login-forgot">
              <button
                type="button"
                onClick={onForgotPassword}
                disabled={loading}
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
  
            {error && (
              <div
                className="login-error"
                role="alert"
              >
                {error}
              </div>
            )}
  
            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading
                ? 'Ingresando...'
                : 'Ingresar'}
            </button>
          </form>
        </section>
      </main>
    </div>
  )
}

export default LoginPage