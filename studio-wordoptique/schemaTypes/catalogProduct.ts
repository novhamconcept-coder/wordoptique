import {defineField, defineType} from 'sanity'

export const catalogProductType = defineType({
  name: 'catalogProduct',
  title: 'Produit du catalogue',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nom du produit',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Identifiant (slug)',
      type: 'slug',
      options: {source: 'name', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'brand',
      title: 'Marque',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'brandSlug',
      title: "Slug marque (filtre page d'accueil)",
      type: 'string',
      description:
        'Ex: energy-lens, energy-lens-color, aqua-light-hm-gp, celestine, ote, aveo, markennovy, hera, speciality, lenticon, dreamcon',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      options: {
        list: [
          {title: 'Lentilles souples', value: 'souples'},
          {title: 'Toriques & Colorées', value: 'toriques-colorees'},
          {title: 'Spécialisées & Sur commande', value: 'specialisees'},
          {title: "Produits d'entretien", value: 'entretien'},
          {title: 'Diagnostic & Lunettes', value: 'diagnostic-lunettes'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'isExclusive',
      title: 'Marque exclusive WordOptique',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'type',
      title: 'Type / sous-titre produit',
      type: 'string',
      description: 'Ex: Lentilles souples sphériques, Collection de 26 couleurs...',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'availability',
      title: 'Disponibilité',
      type: 'string',
      options: {
        list: [
          {title: 'En stock (expédition 24–48h)', value: 'stock'},
          {title: 'Sur commande (délai 30 jours)', value: 'sur-commande'},
        ],
        layout: 'radio',
      },
      initialValue: 'stock',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Photo produit HD',
      type: 'image',
      description:
        'Importez une photo packshot haute résolution (recommandé : min. 1000×750 px, fond blanc ou transparent).',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif (SEO)',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'description',
      title: 'Description courte (optionnel)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'specs',
      title: 'Caractéristiques techniques',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'label', title: 'Paramètre', type: 'string'}),
            defineField({name: 'value', title: 'Valeur', type: 'string'}),
          ],
          preview: {
            select: {title: 'label', subtitle: 'value'},
          },
        },
      ],
    }),
    defineField({
      name: 'sortOrder',
      title: "Ordre d'affichage",
      type: 'number',
      initialValue: 100,
    }),
    defineField({
      name: 'published',
      title: 'Visible sur le site',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'brand',
      media: 'image',
    },
  },
})
