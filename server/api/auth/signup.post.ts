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
  const { name, email, password } = await readBody(event)

  // Validation
  if (!name || !email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name, email, and password are required',
    })
  }

  if (password.length < 6) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Password must be at least 6 characters',
    })
  }

  // Check if user already exists
  const existingUser = users.find((u) => u.email === email)
  if (existingUser) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Email already registered',
    })
  }

  // Create new user
  const newUser: User = {
    id: Math.random().toString(36).substr(2, 9),
    name,
    email,
    password, // In production, hash this with bcrypt
  }

  users.push(newUser)

  // Generate JWT token
  const config = useRuntimeConfig()
  const token = jwt.sign({ id: newUser.id, email: newUser.email }, config.jwtSecret, {
    expiresIn: '7d',
  })

  // Remove password from response
  const { password: _, ...userWithoutPassword } = newUser

  return {
    user: userWithoutPassword,
    token,
  }
})
