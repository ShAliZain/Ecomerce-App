import './AboutPage.css'

function AboutPage() {
  return (
    <section className="about-page">
      <h1>About</h1>
      <p>
        Demo store: product data and image URLs come from the{' '}
        <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">
          Fake Store API
        </a>
        . REST calls go through a single <code>apiRequest</code> helper; paths are
        defined in <code>src/constants/apiEndpoints.js</code>. Built with React &
        Vite.
      </p>
    </section>
  )
}

export default AboutPage
