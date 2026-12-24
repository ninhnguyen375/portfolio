import { renderToString } from 'react-dom/server'
import { App } from './App'
import type { Lang } from './content'

export const render = (lang: Lang) => renderToString(<App lang={lang} />)
