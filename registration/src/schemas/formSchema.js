import { z } from "zod";

export const formSchema = z.object({
    firstName: z
        .string()
        .min(3, "Imię musi mieć co najmniej 3 znaki"),
    lastName: z
        .string()
        .min(3, "Nazwisko musi mieć co najmniej 3 znaki"),
    email: z
        .string()
        .email("Podaj poprawny email"),
    phone: z
        .string()
        .regex(/^[0-9]{9}$/, "Numer telefonu musi mieć 9 cyfr"),
    learningMode: z.enum(["online", "stacjonarnie"], "Wybierz tryb nauki"),

    technologies: z
        .array(z.string())
        .min(1, "Wybierz przynajmniej jedną technologię"),
hasExperience: z.boolean(),

experience: z.array(
    z.object({
        technology: z.string(),
        level: z.string(),
    })
),
});