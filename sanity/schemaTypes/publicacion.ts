import { defineType, defineField } from 'sanity'
import { DocumentTextIcon } from '@sanity/icons'

export const publicacion = defineType({
  name: 'publicacion',
  title: 'Publicación',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      description: 'Ej: "Campeonato Nacional Kyokushin Chiloé"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'disciplina',
      title: 'Disciplina',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Karate', value: 'karate' },
          { title: 'Kickboxing', value: 'kickboxing' },
        ],
      },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'embedHtml',
      title: 'Código Embed',
      type: 'text',
      description:
        'Pega aquí el código que obtienes al hacer clic en "···" → "Insertar publicación" en Facebook o Instagram. Es el <iframe> o <div> completo que te entrega la red social.',
      rows: 8,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'resumen',
      title: 'Resumen',
      type: 'text',
      description: 'Resumen corto de 1-2 líneas para mostrar en la tarjeta chica.',
      rows: 3,
    }),
    defineField({
      name: 'imagenUrl',
      title: 'Imagen de portada',
      type: 'url',
      description:
        'Pega aquí el link directo de una foto del post: en Facebook, clic derecho sobre la foto → "Copiar dirección de la imagen". Si lo dejas vacío, se muestra un fondo genérico.',
    }),
    defineField({
      name: 'fecha',
      title: 'Fecha',
      type: 'date',
      description: 'Opcional. Solo si quieres ordenar publicaciones por fecha.',
      options: {
        dateFormat: 'YYYY-MM-DD',
      },
    }),
  ],
  preview: {
    select: {
      title: 'titulo',
      subtitle: 'disciplina',
    },
    prepare({ title, subtitle }) {
      const label = Array.isArray(subtitle)
        ? subtitle.map((d: string) => (d === 'karate' ? 'Karate' : 'Kickboxing')).join(', ')
        : ''
      return {
        title,
        subtitle: label || 'Sin disciplina',
      }
    },
  },
  orderings: [
    {
      title: 'Fecha',
      name: 'fechaDesc',
      by: [{ field: 'fecha', direction: 'desc' }],
    },
  ],
})
