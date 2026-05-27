const API_URL = import.meta.env.VITE_API_URL

async function handleJsonResponse(response, fallbackMessage) {
  const data = await response.json().catch(() => ({}))

  if (!response.ok || !data.ok) {
    throw new Error(data.error || fallbackMessage)
  }

  return data
}

export async function loginRequest(body) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  })

  return handleJsonResponse(response, 'No se pudo iniciar sesión')
}

export async function forgotPasswordRequest(body) {
  const response = await fetch(`${API_URL}/auth/forgot-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  })

  return handleJsonResponse(response, 'No se pudo enviar la recuperación')
}

export async function resetPasswordRequest(body) {
  const response = await fetch(`${API_URL}/auth/reset-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  })

  return handleJsonResponse(response, 'No se pudo restablecer la contraseña')
}