import jwt from 'jsonwebtoken'

interface User {
  id: string
  email: string
  name: string
}

export default defineEventHandler(async (event) => {
  const { token } = await readBody(event)

  if (!token) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Google token is required',
    })
  }

  try {
    // In production, verify the token with Google's servers
    // For now, this is a placeholder
    // const response = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + token)
    // const data = await response.json()

    // Placeholder user from Google
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: 'user@google.com', // In production, get from Google token
      name: 'Google User', // In production, get from Google token
    }

    // Generate JWT token
    const config = useRuntimeConfig()
    const jwtToken = jwt.sign(
      { id: user.id, email: user.email },
      config.jwtSecret,
      {
        expiresIn: '7d',
      }
    )

    return {
      user,
      token: jwtToken,
    }
  } catch (error) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Google authentication failed',
    })
  }
})
