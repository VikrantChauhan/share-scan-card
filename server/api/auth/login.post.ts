import jwt from 'jsonwebtoken'

interface User {
  id: string
  email: string
  name: string
  password?: string
}

// In-memory user storage (replace with a real database)
const users: User[] = []

export default defineEventHandler(async (event) => {
  const { email, password } = await readBody(event)

  // Validation
  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email and password are required',
    })
  }

  // Find user
  const user = users.find((u) => u.email === email)

  if (!user || user.password !== password) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid email or password',
    })
  }

  // Generate JWT token
  const config = useRuntimeConfig()
  const token = jwt.sign({ id: user.id, email: user.email }, config.jwtSecret, {
    expiresIn: '7d',
  })

  // Remove password from response
  const { password: _, ...userWithoutPassword } = user

  return {
    user: userWithoutPassword,
    token,
  }
})
