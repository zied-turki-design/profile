import { useEffect, useRef, useState } from 'react'
import { ABOUT, HERO, PRACTICE, SITE, UNIVERSITY_PROJECTS, VIDEOS } from './content.js'

const cvHref = SITE.cv ? `${import.meta.env.BASE_URL}${SITE.cv.split('/').map(encodeURIComponent).join('/')}` : ''
const originals = PRACTICE.items.filter((item) => !item.credit)
const recreations = PRACTICE.items.filter((item) => item.credit)

function Placeholder({ children = 'Image' }) {
  return <div className="ph">{children}</div>
}

function ImageOrPlaceholder({ item, eager = false, thumbnail = false }) {
  const [failed, setFailed] = useState(false)
  if (!item?.src || failed) return <Placeholder>{item?.title || 'Image'}</Placeholder>
  const source = thumbnail && item.thumbnail ? item.thumbnail : item.src
  const encodedSource = source.split('/').map(encodeURIComponent).join('/')
  return <img src={`${import.meta.env.BASE_URL}${encodedSource}`} alt={item.title || ''} width={item.width} height={item.height} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
}

function SoundIcon({ muted }) {
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none" />
    {muted ? <path d="M16 9.5l5 5m0-5l-5 5" /> : <><path d="M15.5 9a4 4 0 0 1 0 6" /><path d="M18 6.5a7.5 7.5 0 0 1 0 11" /></>}
  </svg>
}

function VideoPlayer({ video }) {
  const ref = useRef(null)
  const [muted, setMuted] = useState(Boolean(video.muted))
  const toggleSound = () => {
    const element = ref.current
    if (!element) return
    element.muted = !element.muted
    if (!element.muted && element.paused) element.play().catch(() => {})
  }
  return <div className="video-player">
    <video ref={ref} src={`${import.meta.env.BASE_URL}${video.src}`} poster={video.poster ? `${import.meta.env.BASE_URL}${video.poster}` : undefined} width={video.width} height={video.height} controls preload="metadata" autoPlay={video.autoplay} muted={video.muted} loop={video.loop} playsInline onVolumeChange={(event) => setMuted(event.currentTarget.muted)} />
    <button type="button" className={`sound-toggle${muted ? ' is-muted' : ''}`} onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
      <SoundIcon muted={muted} /><span>{muted ? 'Sound on' : 'Sound off'}</span>
    </button>
  </div>
}

function ContactLinks() {
  return <span className="contact-links">
    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
    {SITE.phone && <> · <a href={`tel:${SITE.phone.replace(/[^\d+]/g, '')}`}>{SITE.phone}</a></>}
    {SITE.linkedin && <> · <a href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></>}
    {cvHref && <> · <a href={cvHref} target="_blank" rel="noreferrer">CV (PDF)</a></>}
  </span>
}

function Gallery({ items, onOpen, plans = false, showCaptions = true, masonry = false }) {
  const getColumnCount = () => window.innerWidth <= 560 ? 1 : window.innerWidth <= 900 ? 2 : 3
  const [columnCount, setColumnCount] = useState(getColumnCount)

  useEffect(() => {
    if (!masonry) return
    const updateColumnCount = () => setColumnCount(getColumnCount())
    addEventListener('resize', updateColumnCount)
    return () => removeEventListener('resize', updateColumnCount)
  }, [masonry])

  const renderFigure = (item, index) => <figure key={`${item.src}-${index}`}>
    <button className="m" type="button" style={masonry ? { '--image-ratio': item.ratio || '3 / 2' } : { aspectRatio: item.ratio || (plans ? '4 / 3' : '3 / 2') }} aria-label={`Open ${item.title}`} onClick={() => onOpen(items, index)}>
      <ImageOrPlaceholder item={item} thumbnail />
    </button>
    {showCaptions && <figcaption><b>{item.title}</b>{item.credit ? `Recreation of ${item.credit.project} by ${item.credit.designer}` : item.meta}</figcaption>}
  </figure>

  if (masonry) {
    const columns = Array.from({ length: columnCount }, () => [])
    items.forEach((item, index) => columns[index % columnCount].push({ item, index }))
    return <div className="masonry" style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}>
      {columns.map((column, columnIndex) => <div className="masonry-column" key={columnIndex}>
        {column.map(({ item, index }) => renderFigure(item, index))}
      </div>)}
    </div>
  }

  return <div className={`grid ${plans ? 'g2 plans' : ''}`}>
    {items.map(renderFigure)}
  </div>
}

function App() {
  const [page, setPage] = useState(() => location.hash.slice(1) || 'practice')
  const [lightbox, setLightbox] = useState(null)
  const [infoOpen, setInfoOpen] = useState(false)
  const infoButton = useRef(null)
  const infoClose = useRef(null)
  const infoWasOpen = useRef(false)
  useEffect(() => {
    if (infoOpen) infoClose.current?.focus({ preventScroll: true })
    else if (infoWasOpen.current) infoButton.current?.focus({ preventScroll: true })
    infoWasOpen.current = infoOpen
  }, [infoOpen])
  useEffect(() => {
    const sync = () => { setPage(location.hash.slice(1) || 'practice'); window.scrollTo(0, 0) }
    addEventListener('hashchange', sync)
    return () => removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') { setLightbox(null); setInfoOpen(false) }
      if (lightbox && event.key === 'ArrowLeft') move(-1)
      if (lightbox && event.key === 'ArrowRight') move(1)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [lightbox])
  useEffect(() => {
    document.body.style.overflow = lightbox || infoOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox, infoOpen])

  const openGallery = (items, index) => setLightbox({ items, index })
  const move = (delta) => setLightbox((current) => current && ({ ...current, index: (current.index + delta + current.items.length) % current.items.length }))
  const activeKey = ['practice', 'university', 'videos'].includes(page) ? page : 'practice'

  return <>
    <header>
      <a className="logo" href="#practice">{SITE.name}</a>
      <nav aria-label="Main navigation">
        {[['practice', 'Practice'], ['university', 'Projects'], ['videos', 'Videos']].map(([key, label]) => <a className={activeKey === key ? 'on' : ''} href={`#${key}`} key={key}>{label}</a>)}
        {cvHref && <a href={cvHref} target="_blank" rel="noreferrer">CV (PDF)</a>}
        <button type="button" ref={infoButton} aria-expanded={infoOpen} aria-controls="info" onClick={() => setInfoOpen(true)}>Info</button>
      </nav>
    </header>
    <main>
      {activeKey === 'practice' && <section className="v">
        <p className="hero">{HERO}</p>
        <p className="intro">{PRACTICE.intro}</p>
        <p className="lbl first">Original designs</p>
        <Gallery items={originals} onOpen={openGallery} masonry />
        <p className="lbl">Recreations, credited to their designers</p>
        <Gallery items={recreations} onOpen={openGallery} masonry />
      </section>}
      {activeKey === 'university' && <section className="v university-page">
        <h1 className="university-heading">Academic project</h1>
        {UNIVERSITY_PROJECTS.map((project) => <article className="university-project" key={project.title}>
          <div className="intro"><h2>{project.title}</h2>{project.text && <p>{project.text}</p>}<div className="facts">{project.facts.map(([label, value]) => <span key={label}>{label} <b>{value}</b></span>)}</div></div>
          <p className="lbl first">Floor plans</p><Gallery items={project.plans} onOpen={openGallery} plans />
          <p className="lbl">Renders</p><Gallery items={project.renders} onOpen={openGallery} showCaptions={project.showRenderCaptions !== false} />
        </article>)}
      </section>}
      {activeKey === 'videos' && <section className="v">{VIDEOS.map((video) => <article className={`vid${video.orientation === 'portrait' ? ' vid-portrait' : ''}${video.secondary ? ' vid-secondary' : ''}`} key={video.title}>
        <div className="video-frame">{video.embed ? <iframe src={video.embed} title={video.title} loading="lazy" allowFullScreen /> : video.src ? <VideoPlayer video={video} /> : <div className="m"><Placeholder>Video</Placeholder></div>}</div>
        {(video.title || video.text || video.photo || video.tools.length || video.steps.length) && <div className="info">
          <div className="video-copy">
            {video.title && <h3>{video.title}</h3>}
            {video.text && <p className="video-subtitle">{video.text}</p>}
            {video.format && <section className="video-copy-section"><p className="video-section-label">Format</p><p className="video-section-value">{video.format}</p></section>}
            {video.tools.length > 0 && <section className="video-copy-section"><p className="video-section-label">Tools</p><p className="video-section-value">{video.tools.join(' · ')}</p></section>}
            {video.steps.length > 0 && <section className="video-copy-section"><p className="video-section-label">Process</p><ol className="video-process">{video.steps.map((step, index) => <li key={step}><span className="process-number">{String(index + 1).padStart(2, '0')}</span><span>{step}</span></li>)}</ol></section>}
          </div>
          {video.photo && <button className="m video-photo" type="button" style={{ aspectRatio: video.photo.ratio || '3 / 2' }} aria-label={`Open ${video.photo.title}`} onClick={() => openGallery([video.photo], 0)}><ImageOrPlaceholder item={video.photo} thumbnail /></button>}
        </div>}
      </article>)}</section>}
    </main>
    <footer>{SITE.name}, {SITE.role}<br />{SITE.place}<br /><ContactLinks /></footer>

    <aside id="info" className={infoOpen ? 'open' : ''} aria-hidden={!infoOpen} role="dialog" aria-modal="true" aria-label="About">
      <div className="top"><span className="logo">{SITE.name}</span><button type="button" ref={infoClose} onClick={() => setInfoOpen(false)}>Close</button></div>
      <div className={`about${ABOUT.photo ? ' has-photo' : ''}`}>
        <div className="about-copy">
          <h2>{ABOUT.title}</h2>
          {ABOUT.text.map((text) => <p key={text}>{text}</p>)}
          {ABOUT.facts?.length > 0 && <dl className="about-facts">{ABOUT.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
          <p className="about-contact"><ContactLinks /></p>
        </div>
        {ABOUT.photo && <figure className="photo"><ImageOrPlaceholder item={{ src: ABOUT.photo, title: `Photo of ${SITE.name}`, width: 819, height: 1024 }} /></figure>}
      </div>
    </aside>

    {lightbox && <div id="lb" role="dialog" aria-modal="true" aria-label="Image viewer">
      <div className="bar"><span><button type="button" onClick={() => move(-1)}>Previous</button><button type="button" onClick={() => move(1)}>Next</button></span><button type="button" onClick={() => setLightbox(null)}>Close</button></div>
      <div id="st"><ImageOrPlaceholder item={lightbox.items[lightbox.index]} eager /></div>
      <p id="cap"><span>{lightbox.items[lightbox.index].title}{lightbox.items[lightbox.index].meta ? `, ${lightbox.items[lightbox.index].meta}` : ''}</span>
        {lightbox.items[lightbox.index].credit && <span className="credit">Recreation of <a href={lightbox.items[lightbox.index].credit.url} target="_blank" rel="noreferrer">{lightbox.items[lightbox.index].credit.project}</a> by {lightbox.items[lightbox.index].credit.designer}. Modelled and rendered by me.</span>}
      </p>
    </div>}
  </>
}

export default App
