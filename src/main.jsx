import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, NavLink, Navigate, Route, Routes } from 'react-router'
import { shortenLink } from './link-shortener.js'
import './style.css'

function Shortener() {
  const [shortUrl, setShortUrl] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const url = new URL(fields.get('url').trim())
    const alias = fields.get('alias')

    setShortUrl('')
    setError('')

    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
      setError('Enter a public web address that starts with https:// or http://.')
      return
    }

    setIsSubmitting(true)
    try {
      setShortUrl(await shortenLink(url.href, alias))
    } catch (failure) {
      setError(failure.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="panel">
      <h1>Shorten a link</h1>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="url">Long URL</label>
          <input
            id="url"
            name="url"
            type="url"
            placeholder="https://example.com/your-long-link"
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="field">
          <label htmlFor="alias">
            Custom alias <span className="optional">(optional)</span>
          </label>
          <input
            id="alias"
            name="alias"
            type="text"
            placeholder="my_link"
            pattern="[A-Za-z0-9_]{5,30}"
            maxLength={30}
            autoComplete="off"
            spellCheck={false}
            aria-describedby="alias-help"
            title="5 to 30 letters, numbers, or underscores"
            disabled={isSubmitting}
          />
          <p className="hint" id="alias-help">Use 5 to 30 letters, numbers, or underscores.</p>
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Shortening…' : 'Shorten URL'}
        </button>
      </form>

      <div role="alert">{error && <p className="error">{error}</p>}</div>
      <div role="status">
        {shortUrl && (
          <div className="result">
            <strong>Your short link</strong>
            <a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a>
          </div>
        )}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="panel">
      <h1>About us</h1>
      <p>Link Shrinker is a React project for CPIT 405 Lab 8. It uses is.gd to turn long URLs into short links that anyone can open.</p>
    </section>
  )
}

function App() {
  return (
    <HashRouter>
      <header>
        <div className="header-inner">
          <NavLink className="brand" to="/">Link Shrinker</NavLink>
          <nav aria-label="Main navigation">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About us</NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Shortener />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </HashRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
