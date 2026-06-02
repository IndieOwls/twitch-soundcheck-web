import type { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { ApolloProvider } from '@apollo/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { apolloClient } from '../apollo'
import { store } from '../store'
import { ThemeModeProvider } from './theme/ThemeModeProvider'
import './theme/global-style.css.ts'
import { I18nAppProvider, TranslationProvider } from './i18n'

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <Provider store={store}>
      <ApolloProvider client={apolloClient}>
        <BrowserRouter>
          <HelmetProvider>
            <ThemeModeProvider>
              <TranslationProvider>
                <I18nAppProvider>{children}</I18nAppProvider>
              </TranslationProvider>
            </ThemeModeProvider>
          </HelmetProvider>
        </BrowserRouter>
      </ApolloProvider>
    </Provider>
  )
}
