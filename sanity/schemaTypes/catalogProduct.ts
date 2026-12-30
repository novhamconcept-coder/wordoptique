/**
 * Sanity Studio schema for WordOptique B2B Catalog Products.
 *
 * Copy this file into your Sanity Studio's `schemaTypes/` folder
 * and register `catalogProductType` in `schemaTypes/index.ts`.
 */
export const catalogProductType = {
  name: "catalogProduct",
  title: "Produit du catalogue",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Nom du produit",
      type: "string",
      validation: (rule: { required: () => unknown }) => rule.required(),
    },
    {
      name: "slug",
      title: "Identifiant (slug)",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule: { required: () => unknown }) => rule.required(),
    },
    {
      name: "brand",
      title: "Marque",
      type: "string",
      validation: (rule: { required: () => unknown }) => rule.required(),
    },
    {
      name: "brandSlug",
      title: "Slug marque (filtre page d'accueil)",
      type: "string",
      description:
        "Ex: energy-lens, energy-lens-color, aqua-light-hm-gp, celestine, ote, aveo, markennovy, hera, speciality, lenticon, dreamcon",
      validation: (rule: { required: () => unknown }) => rule.required(),
    },
    {
      name: "category",
      title: "Catégorie",
      type: "string",
      options: {
        list: [
          { title: "Lentilles souples", value: "souples" },
          { title: "Toriques & Colorées", value: "toriques-colorees" },
          { title: "Spécialisées & Sur commande", value: "specialisees" },
          { title: "Produits d'entretien", value: "entretien" },
          { title: "Diagnostic & Lunettes", value: "diagnostic-lunettes" },
        ],
        layout: "radio",
      },
      validation: (rule: { required: () => unknown }) => rule.required(),
    },
    {
      name: "isExclusive",
      title: "Marque exclusive WordOptique",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "type",
      title: "Type / sous-titre produit",
      type: "string",
      description: "Ex: Lentilles souples sphériques, Collection de 26 couleurs...",
      validation: (rule: { required: () => unknown }) => rule.required(),
    },
    {
      name: "availability",
      title: "Disponibilité",
      type: "string",
      options: {
        list: [
          { title: "En stock (expédition 24–48h)", value: "stock" },
          { title: "Sur commande (délai 30 jours)", value: "sur-commande" },
        ],
        layout: "radio",
      },
      initialValue: "stock",
      validation: (rule: { required: () => unknown }) => rule.required(),
    },
    {
      name: "image",
      title: "Photo produit HD",
      type: "image",
      description:
        "Importez une photo packshot haute résolution (recommandé : min. 1000×750 px, fond blanc ou transparent).",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          title: "Texte alternatif (SEO)",
          type: "string",
        },
      ],
    },
    {
      name: "description",
      title: "Description courte (optionnel)",
      type: "text",
      rows: 3,
    },
    {
      name: "specs",
      title: "Caractéristiques techniques",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Paramètre", type: "string" },
            { name: "value", title: "Valeur", type: "string" },
          ],
          preview: {
            select: { title: "label", subtitle: "value" },
          },
        },
      ],
    },
    {
      name: "sortOrder",
      title: "Ordre d'affichage",
      type: "number",
      initialValue: 100,
    },
    {
      name: "published",
      title: "Visible sur le site",
      type: "boolean",
      initialValue: true,
    },
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "brand",
      media: "image",
    },
  },
};
