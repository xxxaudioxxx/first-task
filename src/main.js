import './style.scss'


document.querySelector('#app').innerHTML = `
  <div class="page">
    <div class="container">
      <div class="badge">Frontend Demo</div>
      <h1 class="title">Bundled CSS with Source Maps</h1>
      <p class="subtitle">
        This project demonstrates how authored SCSS is transformed into generated CSS during the build process.
      </p>

      <div class="cards">
        <div class="card">
          <h2>Bundler</h2>
          <p>Vite is used to bundle the project and process styles.</p>
        </div>

        <div class="card">
          <h2>SCSS</h2>
          <p>SCSS variables and nested selectors are compiled into standard CSS.</p>
        </div>

        <div class="card">
          <h2>Source Maps</h2>
          <p>CSS source maps are enabled for easier debugging in browser DevTools.</p>
        </div>
      </div>
    </div>
  </div>
`