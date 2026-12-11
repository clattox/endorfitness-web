import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * Aviso para el "modo publicidad" de la pantalla del gym (endorfitness.cl/pantalla).
 * La Cata activa ese modo desde el control del celular y la tele va rotando estos avisos.
 */
export const aviso = defineType({
  name: 'aviso',
  title: 'Aviso (pantalla, modo publicidad)',
  type: 'document',
  fields: [
    defineField({
      name: 'marca',
      title: 'Marca',
      type: 'string',
      options: {
        list: [
          { title: 'Endorfitness', value: 'endorfitness' },
          { title: 'Dojo Ichigeki (karate / kickboxing)', value: 'dojo' },
          { title: 'ClauNet', value: 'claunet' },
        ],
        layout: 'radio',
      },
      initialValue: 'endorfitness',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'formato',
      title: 'Formato',
      type: 'string',
      options: {
        list: [
          { title: 'Plantilla (escribo el texto y elijo una foto)', value: 'plantilla' },
          { title: 'Imagen a pantalla completa (lámina ya diseñada, ej. en Canva)', value: 'imagen' },
        ],
        layout: 'radio',
      },
      description: 'Para poner una imagen que ocupe toda la tele, elige "Imagen a pantalla completa".',
      initialValue: 'plantilla',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      description:
        'Corto y grande. Ej: ¡Entrena en grupo! (En "Imagen a pantalla completa" no se muestra: sirve para encontrar el aviso en la lista.)',
      validation: (r) => r.required().max(60),
    }),
    defineField({
      name: 'etiqueta',
      title: 'Etiqueta (opcional)',
      type: 'string',
      description: 'Texto chico sobre el título. Ej: Matrículas abiertas',
      hidden: ({ parent }) => parent?.formato === 'imagen',
    }),
    defineField({
      name: 'texto',
      title: 'Texto (opcional)',
      type: 'text',
      rows: 3,
      validation: (r) => r.max(220),
      hidden: ({ parent }) => parent?.formato === 'imagen',
    }),
    defineField({
      name: 'puntos',
      title: 'Puntos (opcional)',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      description: 'Una línea por punto. Ej: Martes 19:00 · Karate',
      validation: (r) => r.max(6),
      hidden: ({ parent }) => parent?.formato === 'imagen',
    }),
    defineField({
      name: 'foto',
      title: 'Foto',
      type: 'image',
      options: { hotspot: true },
      description:
        'Va en la mitad izquierda de la plantilla. Usa el punto de enfoque para elegir qué parte se ve. Para una imagen que ocupe toda la tele, cambia el Formato.',
      hidden: ({ parent }) => parent?.formato === 'imagen',
    }),
    defineField({
      name: 'imagen',
      title: 'Imagen a pantalla completa (horizontal, 1920×1080)',
      type: 'image',
      description: 'Se muestra a pantalla completa, sin la hora ni los puntitos encima.',
      hidden: ({ parent }) => parent?.formato !== 'imagen',
    }),
    defineField({
      name: 'imagenVertical',
      title: 'Versión vertical (opcional, 1080×1920)',
      type: 'image',
      description:
        'Solo si la tele se pone vertical. Si no la subes, en vertical se muestra la imagen horizontal completa, con franjas arriba y abajo.',
      hidden: ({ parent }) => parent?.formato !== 'imagen',
    }),
    defineField({
      name: 'ajuste',
      title: 'Cómo se ajusta la imagen',
      type: 'string',
      options: {
        list: [
          { title: 'Llenar toda la pantalla (puede recortar un poco los bordes)', value: 'llenar' },
          { title: 'Mostrar la imagen completa (puede dejar franjas negras)', value: 'completa' },
        ],
        layout: 'radio',
      },
      initialValue: 'llenar',
      hidden: ({ parent }) => parent?.formato !== 'imagen',
    }),
    defineField({
      name: 'enlace',
      title: 'Enlace del código QR (opcional)',
      type: 'url',
      description: 'WhatsApp (https://wa.me/569…), Instagram o una página. Se muestra como código QR.',
      validation: (r) => r.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'textoEnlace',
      title: 'Texto junto al QR',
      type: 'string',
      description: 'Ej: Escríbenos por WhatsApp',
      hidden: ({ parent }) => !parent?.enlace || parent?.formato === 'imagen',
    }),
    defineField({
      name: 'ocultarTextoQr',
      title: 'Ocultar el texto junto al QR',
      type: 'boolean',
      hidden: ({ parent }) => !parent?.enlace || parent?.formato === 'imagen',
    }),
    defineField({
      name: 'ocultarEnlaceQr',
      title: 'Ocultar el número o la dirección junto al QR',
      type: 'boolean',
      description: 'Ej: +56 9 6686 2346 o claunet.cl',
      hidden: ({ parent }) => !parent?.enlace || parent?.formato === 'imagen',
    }),
    // Versión anterior de estas opciones: ya no se usan, quedan ocultas para no mostrar avisos de campos desconocidos
    defineField({ name: 'mostrarTextoQr', type: 'boolean', hidden: true }),
    defineField({ name: 'mostrarEnlaceQr', type: 'boolean', hidden: true }),
    defineField({
      name: 'activo',
      title: '¿Mostrar en la tele?',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'orden',
      title: 'Orden',
      type: 'number',
      initialValue: 1,
    }),
    defineField({
      name: 'segundos',
      title: 'Segundos en pantalla',
      type: 'number',
      initialValue: 15,
      validation: (r) => r.min(5).max(120),
    }),
  ],
  orderings: [{ title: 'Orden', name: 'ordenAsc', by: [{ field: 'orden', direction: 'asc' }] }],
  preview: {
    select: { title: 'titulo', marca: 'marca', activo: 'activo', media: 'foto', imagen: 'imagen' },
    prepare: ({ title, marca, activo, media, imagen }) => ({
      title,
      media: imagen ?? media,
      subtitle: `${activo === false ? '⚪ Oculto' : '🟢 En la tele'} · ${
        { endorfitness: 'Endorfitness', dojo: 'Dojo Ichigeki', claunet: 'ClauNet' }[marca as string] ?? ''
      }`,
    }),
  },
})
