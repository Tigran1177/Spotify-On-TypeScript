import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {SpotifyWrraper} from './Spotify.Wrapper.tsx'

createRoot(document.getElementById('root')!).render(
  <SpotifyWrraper>
    <App />
  </SpotifyWrraper>,
)
