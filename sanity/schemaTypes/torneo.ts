import { defineType, defineField } from 'sanity'
import { StarIcon } from '@sanity/icons'

export const torneo = defineType({
  name: 'torneo',
  title: 'Torneo / Actividad',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'fecha',
      title: 'Fecha',
      type: 'date',
      validation: (rule) => rule.required(),
      options: {
        dateFormat: 'YYYY-MM-DD',
      },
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
      name: 'hora',
      title: 'Hora',
      type: 'string',
      description: 'Ej: "19:00 hrs" o "18:00 - 20:00"',
    }),
    defineField({
      name: 'lugar',
      title: 'Lugar',
      type: 'string',
      description: 'Ej: "Gimnasio Municipal de Cañete"',
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'imagen',
      title: 'Imagen',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
  ],
  preview: {
    select: {
      title: 'titulo',
      subtitle: 'fecha',
      media: 'imagen',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle ? new Date(subtitle).toLocaleDateString('es-CL') : undefined,
        media,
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
