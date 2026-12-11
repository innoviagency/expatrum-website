'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'

export function Link({ to, ...props }: Omit<ComponentProps<typeof NextLink>, 'href'> & { to: string }) {
  return <NextLink href={to} {...props} />
}

export function useLocation() {
  return { pathname: usePathname() }
}
