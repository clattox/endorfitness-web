import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * Biblioteca de dibujos de ejercicios para la pantalla del gym (endorfitness.cl/pantalla).
 * Cada dibujo se sube una sola vez: cualquier ejercicio de cualquier rutina cuyo nombre
 * calce con el nombre o con una de las "otras formas de escribirlo" lo muestra solo.
 */
export const ejercicio = defineType({
  name: 'ejercicio',
  title: 'Ejercicio (biblioteca de dibujos)',
  type: 'document',
  fields: [
    defineField({
      name: 'nombre',
      title: 'Nombre del ejercicio',
      type: 'string',
      description: 'Ej: "Hip thrust con barra". Se compara con el nombre que la Cata escribe en las rutinas.',
      validation: (r) => r.required().max(60),
    }),
    defineField({
      name: 'alias',
      title: 'Otras formas de escribirlo (opcional)',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      description:
        'Palabras clave que también deben mostrar este dibujo. Ej: "hip thrust" o "puente gluteo". ' +
        'Basta con el comienzo de cada palabra ("lateral" sirve para "laterales"). No importan mayúsculas ni tildes.',
    }),
    defineField({
      name: 'dibujo',
      title: 'Dibujo',
      type: 'image',
      description: 'Ideal con fondo transparente o blanco, del mismo estilo que los demás.',
      validation: (r) => r.required(),
    }),
  ],
  orderings: [{ title: 'Nombre', name: 'nombre', by: [{ field: 'nombre', direction: 'asc' }] }],
  preview: {
    select: { title: 'nombre', alias: 'alias', media: 'dibujo' },
    prepare: ({ title, alias, media }) => ({
      title,
      media,
      subtitle: ((alias as string[] | undefined) ?? []).join(' · '),
    }),
  },
})
