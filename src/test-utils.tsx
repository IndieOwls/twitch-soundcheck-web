import type { ReactElement } from 'react'
import { render, type RenderOptions, type RenderResult } from '@testing-library/react'
import { TestProviders } from './test-providers'

function customRender(ui: ReactElement, options?: RenderOptions): RenderResult {
  return render(ui, { wrapper: TestProviders, ...options })
}

export { customRender as render }
export { render as rawRender, screen } from '@testing-library/react'
