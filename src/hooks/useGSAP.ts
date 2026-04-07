import { useLayoutEffect, useRef, type DependencyList } from 'react'
import gsap from 'gsap'

export function useGSAP(
  callback: (root: HTMLElement) => void,
  deps?: DependencyList,
) {
  const scope = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const ctx = gsap.context(() => {
      callback(root)
    }, root)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps ?? [])

  return scope
}
