import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './shared/uusiIlme/fontti.css'
import './shared/uusiIlme/osat.css'
import './nightlife.css'
import './components/arvosana.css'
import App from './App.tsx'
import { adoptPrerenderedHead } from './shared/seo/adoptPrerenderedHead'
import { pidaYksikotKoossa } from './shared/yksikotKoossa'

// Esirenderöity head-tagi väistyy, kun sivu kirjoittaa saman tagin samalla arvolla (ks. tiedoston otsake).
adoptPrerenderedHead()

// "2 h 44 min", "klo 17–18.30" ja "36 päivää" pysyvät yhdellä rivillä joka sivulla ja kielellä.
pidaYksikotKoossa()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
