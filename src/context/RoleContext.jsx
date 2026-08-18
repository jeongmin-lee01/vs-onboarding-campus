import { createContext, useContext, useEffect, useState } from 'react'

const RoleContext = createContext(null)
const ROLE_KEY = 'onboarding:role'

function readInitialRole() {
  try {
    const stored = window.sessionStorage.getItem(ROLE_KEY)
    if (stored === 'ADMIN' || stored === 'SELF') return stored
  } catch {
    // sessionStorage 접근 불가 시 기본값으로 폴백
  }
  return 'ADMIN'
}

export function RoleProvider({ children }) {
  const [role, setRole] = useState(readInitialRole)

  useEffect(() => {
    window.sessionStorage.setItem(ROLE_KEY, role)
  }, [role])

  return <RoleContext.Provider value={{ role, setRole }}>{children}</RoleContext.Provider>
}

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error('useRole must be used within RoleProvider')
  return ctx
}
