import { useMDXComponents as getDocsMDXComponents } from 'nextra-theme-docs'
import { PhoneFrame } from './components/media'

export function useMDXComponents(components = {}) {
  return getDocsMDXComponents({ PhoneFrame, ...components })
}
