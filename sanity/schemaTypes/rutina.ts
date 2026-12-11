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
      // Por defecto, la fecha de hoy (según el reloj del computador o teléfono donde se edita)
      initialValue: () => new Date().toLocaleDateString('sv-SE'),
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
              name: 'series',
              title: 'Series',
              type: 'array',
              description: 'Una fila por serie, con sus repeticiones y su peso. Se muestran en ese orden en la tele.',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'serie',
                  title: 'Serie',
                  fields: [
                    defineField({
                      name: 'reps',
                      title: 'Repeticiones',
                      type: 'string',
                      description: 'Ej: 12  ·  10/15  ·  30"',
                    }),
                    defineField({
                      name: 'carga',
                      title: 'Peso',
                      type: 'string',
                      description: 'Ej: 10 kg  ·  2 discos  ·  Sin peso (déjalo vacío si no aplica)',
                    }),
                  ],
                  preview: {
                    select: { reps: 'reps', carga: 'carga' },
                    prepare: ({ reps, carga }) => ({
                      title: `${reps || '—'} reps`,
                      subtitle: carga || 'sin peso indicado',
                    }),
                  },
                }),
              ],
            }),
            // Formato antiguo (todo en un solo texto). Se mantiene oculto por compatibilidad.
            defineField({ name: 'reps', title: 'Repeticiones (antiguo)', type: 'string', hidden: true }),
            defineField({ name: 'carga', title: 'Carga (antiguo)', type: 'string', hidden: true }),
            defineField({
              name: 'imagen',
              title: 'Ilustración (opcional)',
              type: 'image',
              description:
                'Solo si este ejercicio necesita un dibujo distinto. Si se deja vacío, se usa el de la biblioteca de ejercicios según el nombre.',
            }),
            defineField({
              name: 'nota',
              title: 'Nota (opcional)',
              type: 'string',
              description: 'Ej: Con banda verde',
            }),
          ],
          preview: {
            select: { title: 'nombre', series: 'series', media: 'imagen' },
            prepare: ({ title, series, media }) => ({
              title,
              media,
              subtitle: ((series as { reps?: string; carga?: string }[] | undefined) ?? [])
                .map((x) => [x.reps, x.carga].filter(Boolean).join(' × '))
                .join('  ·  '),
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
