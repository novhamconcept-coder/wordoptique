import { z } from "zod";

export const CALLBACK_TIME_OPTIONS = ["Matin", "Après-midi", "Peu importe"] as const;

export const callbackRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Saisissez votre nom et prénom.")
    .max(100, "Le nom ne peut pas dépasser 100 caractères.")
    .regex(/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u, "Vérifiez le format de votre nom."),
  practiceName: z
    .string()
    .trim()
    .min(2, "Saisissez le nom de votre magasin ou cabinet d'optique.")
    .max(120, "Le nom du magasin ou cabinet d'optique est trop long."),
  city: z
    .string()
    .trim()
    .min(2, "Saisissez votre ville.")
    .max(80, "Le nom de la ville est trop long."),
  phone: z
    .string()
    .trim()
    .min(8, "Saisissez un numéro de téléphone valide.")
    .max(24, "Le numéro est trop long.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return /^\+?[\d\s().-]+$/.test(value) && digits.length >= 8 && digits.length <= 15;
    }, "Saisissez un numéro avec 8 à 15 chiffres."),
  bestTime: z.enum(CALLBACK_TIME_OPTIONS, {
    message: "Sélectionnez le meilleur moment pour vous rappeler.",
  }),
});

export type CallbackRequest = z.infer<typeof callbackRequestSchema>;
