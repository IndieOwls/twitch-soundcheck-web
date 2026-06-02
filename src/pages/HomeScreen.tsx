import { Navbar } from '../components/organisms/Navbar'
import { Container } from '../components/primitives/Container'
import { Button } from '../components/primitives/Button'
import { SeoHead } from '../app/seo'
import { T } from '../app/i18n'

export function HomeScreen() {
  return (
    <>
      <SeoHead title="Home" />
      <Navbar />
      <main id="main-content">
        <Container>
          <h1>
            <T k="home.hero.title" />
          </h1>
          <p>
            <T k="home.hero.caption" />
          </p>
          <Button>
            <T k="home.hero.cta" />
          </Button>
        </Container>
      </main>
    </>
  )
}
