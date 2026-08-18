import { useEffect, useState } from 'react'

function readValue(key, initialValue) {
  try {
    const item = window.localStorage.getItem(key)
    if (item !== null) return JSON.parse(item)
  } catch {
    // localStorage 접근 불가 시 초기값으로 폴백
  }
  return typeof initialValue === 'function' ? initialValue() : initialValue
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readValue(key, initialValue))

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
