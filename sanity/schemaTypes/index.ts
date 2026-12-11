import { type SchemaTypeDefinition } from 'sanity'
import { torneo } from './torneo'
import { publicacion } from './publicacion'
import { rutina } from './rutina'
import { aviso } from './aviso'
import { ejercicio } from './ejercicio'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [torneo, publicacion, rutina, ejercicio, aviso],
}
