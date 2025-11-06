import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'


import { safeLocalStorage } from './../../utils/safeLocalStorage'
import type { User } from '../types/auth.types'
import { setCredentials, clearCredentials } from '../slices/auth.slice'

const KEY = 'auth' // one key keeps it simple

interface AuthState {
  user: User | null
}

interface RootStateForListener {
  auth: AuthState
}

// Create listener middleware
export const listenerMiddleware = createListenerMiddleware()

listenerMiddleware.startListening({
  matcher: isAnyOf(setCredentials, clearCredentials),
  effect: async (action, api) => {
    const state = api.getState() as RootStateForListener
    if (clearCredentials.match(action)) {
      safeLocalStorage.remove(KEY)
      return
    }
    // Only store user object in localStorage (tokens are in cookies)
    const payload = {
      user: state.auth.user,
    }
    safeLocalStorage.set(KEY, JSON.stringify(payload))
  },
})