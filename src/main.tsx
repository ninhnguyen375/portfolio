import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import './styles.css'
import { App } from './App'

const root = document.getElementById('root')!
const app = <App lang={document.documentElement.lang === 'en' ? 'en' : 'vi'} />

// The production build is prerendered; the dev server starts from an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
