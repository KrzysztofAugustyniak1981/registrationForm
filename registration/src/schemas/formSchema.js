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

    technologies: z
        .array(z.string())
        .min(1, "Wybierz przynajmniej jedną technologię"),

    hasExperience: z.boolean(),

    experience: z
        .array(
            z.object({
                technology: z.enum(["JavaScript", "Python", "C++", "Inne"]),
                level: z.enum(["1", "2", "3", "4", "5"]),
            })
        )
        .optional(),

    courseType: z.enum(["online", "stacjonarna"], {
        required_error: "Wybierz formę kursu",
    }),

    cv: z
        .any()
        .refine((files) => files?.length === 1, "Dodaj plik CV")
        .refine((files) => {
            const file = files?.[0]
            return file && file.size <= 5 * 1024 * 1024
        }, "Plik musi być mniejszy niż 5MB")
        .refine((files) => {
            const file = files?.[0]
            return (
                file &&
                ["image/jpeg", "image/png"].includes(file.type)
            )
        }, "CV musi być w formacie JPG lub PNG i poniżej 5MB"),
})
    .refine(
        (data) => {
            if (!data.hasExperience) return true;
            return data.experience && data.experience.length > 0;
        },
        {
            message: "Dodaj przynajmniej jedną technologię",
            path: ["experience"],
        }
    );