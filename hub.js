// The list of games in index.html is the only data. This puts one of them on stage.
const $ = id => document.getElementById(id)
const games = [...document.querySelectorAll('.games a')]
const scene = $('scene')
let current

$('count').textContent = games.length

function show(game) {
  if (game === current) return
  current = game
  const text = part => game.querySelector('.' + part)?.textContent ?? ''
  for (const part of ['name', 'nepali', 'about', 'players']) $('stage-' + part).textContent = text(part)
  $('stage-play').href = game.href
  $('stage-play').setAttribute('aria-label', 'Play ' + text('name'))
  for (const g of games) g.classList.toggle('on', g === game)

  // The page wears the colours of the game on stage.
  for (const name of ['--tone', '--accent']) {
    document.documentElement.style.setProperty(name, game.style.getPropertyValue(name))
  }
  document.querySelector('meta[name=theme-color]').content = game.style.getPropertyValue('--accent')
  showCover(game)
}

const launcher = matchMedia('(min-width: 900px) and (min-height: 600px)')

async function showCover(game) {
  if (!launcher.matches) return // phones never download the large covers
  const cover = new Image()
  cover.alt = ''
  cover.src = game.querySelector('img').dataset.cover
  cover.style.objectPosition = game.style.getPropertyValue('--focus')
  // Wait for the picture, so the old one stays up until the new one can replace it.
  await cover.decode().catch(() => {})
  if (game !== current) return
  scene.append(cover)
  setTimeout(() => { while (cover.isConnected && scene.firstChild !== cover) scene.firstChild.remove() }, 450)
}

games.forEach((game, i) => {
  game.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(game) })
  game.addEventListener('focus', () => show(game))
  game.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    games[(i + step + games.length) % games.length].focus()
  })
})

launcher.addEventListener('change', () => { if (!scene.children.length) showCover(current) })
show(games.at(-1)) // newest first on stage

// Fetch the other covers once the page is ready, so switching is instant.
addEventListener('load', () => {
  if (launcher.matches) for (const g of games) new Image().src = g.querySelector('img').dataset.cover
})
