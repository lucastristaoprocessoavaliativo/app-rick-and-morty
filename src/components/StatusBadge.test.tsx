import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { StatusBadge } from '../components/StatusBadge'

describe('StatusBadge', () => {
  it('renders alive status in portuguese', () => {
    render(<StatusBadge status="Alive" />)
    expect(screen.getByText('Vivo')).toBeInTheDocument()
  })

  it('renders dead status in portuguese', () => {
    render(<StatusBadge status="Dead" />)
    expect(screen.getByText('Morto')).toBeInTheDocument()
  })

  it('renders unknown status in portuguese', () => {
    render(<StatusBadge status="unknown" />)
    expect(screen.getByText('Desconhecido')).toBeInTheDocument()
  })
})
