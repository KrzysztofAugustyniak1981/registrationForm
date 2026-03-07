import { useFieldArray } from "react-hook-form";
import styles from "./experience.module.css";

const technologiesList = [
    "JavaScript",
    "Python",
    "C++",
    "Inne"
];

export default function ExperienceFields({ control, register, watch }) {

    const { fields, append, remove } = useFieldArray({
        control,
        name: "experience",
    });

    const watchedExperience = watch("experience");

    const selectedTechnologies = watchedExperience?.map(e => e.technology) || [];

    return (
        <div className={styles.container}>
            <h2>Czy masz doświadczenie w programowaniu?</h2>


            <button
                type="button"
                className={styles.addButton}
                onClick={() => append({ technology: "JavaScript", level: "1" })}
            >
                Dodaj doświadczenie
            </button>

            {fields.map((field, index) => (
                <div key={field.id} className={styles.row}>

                    <select
                        className={styles.select}
                        {...register(`experience.${index}.technology`)}
                    >
                        {technologiesList.map((tech) => (
                            <option
                                key={tech}
                                value={tech}
                                disabled={selectedTechnologies.includes(tech)}
                            >
                                {tech}
                            </option>
                        ))}
                    </select>

                    <select
                        className={styles.select}
                        {...register(`experience.${index}.level`)}
                    >
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>

                    <button
                        type="button"
                        className={styles.deleteButton}
                        onClick={() => remove(index)}
                    >
                        Usuń
                    </button>

                </div>
            ))}
        </div>
    );
}