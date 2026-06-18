import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
})

export async function sendContactMessage(payload: {
  name: string
  email: string
  phone: string
  message: string
}) {
  const { data } = await api.post('/posts', payload)
  return data
}
