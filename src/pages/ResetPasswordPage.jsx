import { useMemo, useState } from 'react'
import { resetPasswordRequest } from '../services/authApi'

function ResetPasswordPage({ onBackToLogin }) {
  const token = useMemo(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('token') || ''
  }, [])

  const [form, setForm] = useState({
    newPassword: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccessMessage('')

    if (!token) {
      setError('El enlace de recuperación no es válido')
      return
    }

    if (!form.newPassword.trim() || !form.confirmPassword.trim()) {
      setError('Ingrese y confirme la nueva contraseña')
      return
    }

    if (form.newPassword.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }

    if (form.newPassword !== form.confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    setLoading(true)

    try {
      const data = await resetPasswordRequest({
        token,
        newPassword: form.newPassword,
        confirmPassword: form.confirmPassword
      })

      setSuccessMessage(data.message || 'Contraseña actualizada correctamente')

      setTimeout(() => {
        onBackToLogin()
      }, 1500)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-bg">
      <div className="container py-5">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-12 col-md-6 col-lg-5 col-xl-4">
            <div className="card border-0 shadow-lg rounded-4">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <h1 className="h3 mb-2">SmartTrack</h1>
                  <p className="text-muted mb-0">Nueva contraseña</p>
                </div>

                {!token && (
                  <div className="alert alert-danger py-2" role="alert">
                    El enlace de recuperación no es válido.
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Nueva contraseña</label>
                    <input
                      type="password"
                      name="newPassword"
                      className="form-control form-control-lg"
                      value={form.newPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      disabled={loading || !token}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Confirmar contraseña</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control form-control-lg"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      disabled={loading || !token}
                    />
                  </div>

                  {error && (
                    <div className="alert alert-danger py-2" role="alert">
                      {error}
                    </div>
                  )}

                  {successMessage && (
                    <div className="alert alert-success py-2" role="alert">
                      {successMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary w-100 btn-lg mt-2"
                    disabled={loading || !token}
                  >
                    {loading ? 'Actualizando...' : 'Actualizar contraseña'}
                  </button>

                  <button
                    type="button"
                    className="btn btn-link w-100 mt-3 text-decoration-none"
                    onClick={onBackToLogin}
                    disabled={loading}
                  >
                    Volver al inicio de sesión
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResetPasswordPage