import './style.css'

/* ── Havne — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The market', href: 'index.html' },
  { key: 'catch', label: "Today's catch", href: 'catch.html' },
  { key: 'stalls', label: 'Stalls', href: 'stalls.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/havne/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/havne/index.html" aria-label="Havne — home">
        <span class="brand-mark">H<i>·</i></span>
        <span class="brand-name">Havne<sup>Bergen</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-salmon" href="/havne/catch.html">Today's catch</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/havne/index.html" aria-label="Havne — home">
            <span class="brand-mark">H<i>·</i></span>
            <span class="brand-name">Havne<sup>Bergen</sup></span>
          </a>
          <p class="footer-tag">Bergen's working fish market on the old harbour — family stalls and the daily catch from the fjords since 1928.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The market</h4>
            <ul>
              <li><a href="/havne/index.html">Home</a></li>
              <li><a href="/havne/catch.html">Today's catch</a></li>
              <li><a href="/havne/stalls.html">The stallholders</a></li>
              <li><a href="/havne/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/havne/contact.html">Torget 1, Bergen</a></li>
              <li><a href="mailto:kontor@havne.no">kontor@havne.no</a></li>
              <li><a href="tel:+4755531210">+47 55 53 12 10</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Hours</h4>
            <ul>
              <li><span style="color:#4A5A60">Daily 07:00 – 17:00</span></li>
              <li><span style="color:#4A5A60">Smokehouse 08:00 – 18:00</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Havne fisketorg. The best fish goes before ten.</span>
        <span class="tide">Still swimming this morning</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the office reads everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Takk, ${name}. Your message is on the board — the office replies by the end of the day.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
