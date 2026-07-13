import { useLocalStorage } from '@vueuse/core'
import { UserDetail } from './api/AuthApi'

export const token = useLocalStorage('token', '')
export const user = useLocalStorage('user', null)

let userRequest = null

export const hasUserProfile = (value) => !!(value?.id && value?.name && value?.role)

const normalizeUser = (data) => data?.data?.user || data?.data?.user_data || data?.data

export const setAuth = ({ token: newToken, user: newUser }) => {
  token.value = newToken
  user.value = newUser
}

export const clearAuth = () => {
  token.value = ''
  user.value = null
  userRequest = null
}

export const loadUserOnce = async () => {
  if (!token.value) return null
  if (hasUserProfile(user.value)) return user.value
  if (userRequest) return userRequest

  userRequest = UserDetail(token.value)
    .then(async (res) => {
      const data = await res.json()
      const profile = normalizeUser(data)

      if (!res.ok || !hasUserProfile(profile)) {
        clearAuth()
        return null
      }

      user.value = profile
      return profile
    })
    .finally(() => {
      userRequest = null
    })

  return userRequest
}
