import { useEffect, useState } from 'react'

/** Returns the id of the section currently being read. Pass a stable array of ids. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2
      const passed = ids.filter(
        (id) => document.getElementById(id)!.getBoundingClientRect().top < window.innerHeight * 0.35,
      )
      setActive((atBottom ? ids.at(-1) : passed.at(-1)) ?? ids[0])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
