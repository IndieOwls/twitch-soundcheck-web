import { Navbar } from '../components/organisms/Navbar'
import { Container } from '../components/primitives/Container'
import { SeoHead } from '../app/seo'
import { T } from '../app/i18n'

export function AboutScreen() {
  return (
    <>
      <SeoHead title="About" />
      <Navbar />
      <main id="main-content">
        <Container>
          <h1>
            <T k="about.title" />
          </h1>
          <p>
            <T k="about.content.p1" />
          </p>
        </Container>
      </main>
    </>
  )
}
