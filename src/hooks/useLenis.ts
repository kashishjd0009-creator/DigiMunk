import { useContext } from 'react'
import { LenisContext } from '../context/lenis-context'

export function useLenis() {
  return useContext(LenisContext)
}
