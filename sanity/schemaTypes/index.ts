import { type SchemaTypeDefinition } from 'sanity'
import { torneo } from './torneo'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [torneo],
}
