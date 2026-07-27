import { type SchemaTypeDefinition } from 'sanity'
import { torneo } from './torneo'
import { publicacion } from './publicacion'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [torneo, publicacion],
}
