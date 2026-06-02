import { Link } from 'react-router-dom'
import { Navbar } from '../components/organisms/Navbar'
import { Container } from '../components/primitives/Container'
import { SeoHead } from '../app/seo'

export function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found" />
      <Navbar />
      <main id="main-content">
        <Container>
          <h1>Page Not Found</h1>
          <p>The page you're looking for doesn't exist.</p>
          <p>
            <Link to="/">Go home</Link>
          </p>
        </Container>
      </main>
    </>
  )
}
