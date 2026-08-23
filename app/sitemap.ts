import { MetadataRoute } from 'next'

// Sitemap en el patrón de felipe-wulfen-academia y dojo-ichigeki-web
// (MetadataRoute estándar del App Router). Solo rutas reales del sitio:
// se excluyen /studio y las rutas de redirect (/dojo-ichigeki*) porque
// ya no existen como páginas y apuntan a dojocañete.cl.
const BASE = 'https://endorfitness.cl'

type ChangeFrequency = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'

interface StaticRoute {
  path: string
  changeFrequency: ChangeFrequency
  priority: number
}

const STATIC_ROUTES: StaticRoute[] = [
  { path: '', changeFrequency: 'monthly', priority: 1.0 },
  { path: '/politica-privacidad', changeFrequency: 'yearly', priority: 0.2 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_ROUTES.map((route) => ({
    url: `${BASE}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}