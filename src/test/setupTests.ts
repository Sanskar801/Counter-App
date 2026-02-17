import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock static asset imports
vi.mock('/vite.svg', () => ({
  default: 'mocked-vite-logo.svg'
}))

vi.mock('./assets/react.svg', () => ({
  default: 'mocked-react-logo.svg'
}))