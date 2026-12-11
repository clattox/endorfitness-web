import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * Rutina de Endorfitness para la pantalla del gym (endorfitness.cl/pantalla).
 * Se edita en el Studio de endorfitness.cl/studio (y también puede registrarse en el
 * de dojocanete.cl: ambos comparten el proyecto Sanity shyqi0mw / production).
 */
export const rutina = defineType({
  name: 'rutina',
  title: 'Rutina (pantalla Endorfitness)',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Nombre de la rutina',
      type: 'string',
      description: 'Ej: Rutina 1, Tren inferior, Rutina A…',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'fechaInicio',
      title: 'Fecha de inicio',
      type: 'date',
      options: { dateFormat: 'D/M/YYYY' },
    }),
    defineField({
      name: 'activa',
      title: '¿Mostrar en la pantalla del gym?',
      type: 'boolean',
      initialValue: true,
      description: 'Desactívala para guardarla como historial sin mostrarla en la tele.',
    }),
    defineField({
      name: 'orden',
      title: 'Orden en pantalla',
      type: 'number',
      description: 'Orden en que van pasando en la tele (1, 2, 3…). Al terminar la última vuelve a la primera.',
      initialValue: 1,
    }),
    defineField({
      name: 'ejercicios',
      title: 'Ejercicios',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'ejercicio',
          title: 'Ejercicio',
          fields: [
            defineField({
              name: 'nombre',
              title: 'Ejercicio',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'reps',
              title: 'Repeticiones',
              type: 'string',
              description: 'Texto libre. Ej: 12 - 12 - 12  ·  10-15  ·  30" - 35" - 35"',
            }),
            defineField({
              name: 'carga',
              title: 'Carga',
              type: 'string',
              description: 'Texto libre. Ej: 10 kg - 20 kg - 30 kg  ·  2 discos  ·  Sin peso',
            }),
            defineField({
              name: 'imagen',
              title: 'Ilustración (opcional)',
              type: 'image',
              description: 'Dibujo del ejercicio. Si no hay, se muestra solo el texto.',
            }),
            defineField({
              name: 'nota',
              title: 'Nota (opcional)',
              type: 'string',
              description: 'Ej: Con banda verde',
            }),
          ],
          preview: {
            select: { title: 'nombre', reps: 'reps', carga: 'carga', media: 'imagen' },
            prepare: ({ title, reps, carga, media }) => ({
              title,
              media,
              subtitle: [reps, carga].filter(Boolean).join('  ·  '),
            }),
          },
        }),
      ],
    }),
  ],
  orderings: [
    { title: 'Orden en pantalla', name: 'ordenAsc', by: [{ field: 'orden', direction: 'asc' }] },
    { title: 'Más recientes', name: 'fechaDesc', by: [{ field: 'fechaInicio', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'titulo', fecha: 'fechaInicio', activa: 'activa' },
    prepare: ({ title, fecha, activa }) => ({
      title,
      subtitle: `${activa ? '🟢 En pantalla' : '⚪ Guardada'}${fecha ? ` · desde ${fecha}` : ''}`,
    }),
  },
})
