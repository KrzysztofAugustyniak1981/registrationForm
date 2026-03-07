import React, { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema } from "../../schemas/formSchema";
import ExperienceFields from "../experienceFields/experienceFields";
import styles from "./form.module.css";
import Modal from "../modal/modal";
import { useState } from "react";

export default function Form() {

    const {
        register,
        handleSubmit,
        control,
        watch,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            technologies: [],
            courseType: "",
            hasExperience: false,
            experience: [],
            cv: null,
        },
    });

    const hasExperience = watch("hasExperience");
    const watchedExperience = watch("experience") || [];
    const [modalData, setModalData] = useState(null);

    const onSubmit = (data) => {
        setModalData(data);
    };

    return (
        <>
            <h1 className={styles.title}>
                Formularz zgłoszeniowy na kurs programowania
            </h1>

            <form
                className={styles.formContainer}
                onSubmit={handleSubmit(onSubmit)}
            >

                <h2>Dane osobowe</h2>

                <input
                    className={styles.input}
                    placeholder="Imię"
                    {...register("firstName")}
                />
                {errors.firstName && (
                    <p className={styles.error}>{errors.firstName.message}</p>
                )}

                <input
                    className={styles.input}
                    placeholder="Nazwisko"
                    {...register("lastName")}
                />
                {errors.lastName && (
                    <p className={styles.error}>{errors.lastName.message}</p>
                )}

                <input
                    className={styles.input}
                    placeholder="Email"
                    {...register("email")}
                />
                {errors.email && (
                    <p className={styles.error}>{errors.email.message}</p>
                )}

                <input
                    className={styles.input}
                    placeholder="Telefon"
                    {...register("phone")}
                />
                {errors.phone && (
                    <p className={styles.error}>{errors.phone.message}</p>
                )}

                <h2>Preferencje kursu</h2>

                <div className={styles.radioGroup}>
                    <label>Wybierz formę nauki:</label>

                    <label>
                        <input
                            type="radio"
                            value="stacjonarna"
                            {...register("courseType")}
                        />
                        Stacjonarna
                    </label>

                    <label>
                        <input
                            type="radio"
                            value="online"
                            {...register("courseType")}
                        />
                        Online
                    </label>
                </div>

                {errors.courseType && (
                    <p className={styles.error}>{errors.courseType.message}</p>
                )}

                <select
                    className={styles.input}
                    multiple
                    {...register("technologies")}
                >
                    <option value="React">React</option>
                    <option value="Node.js">Node.js</option>
                    <option value="HTML">HTML</option>
                    <option value="CSS">CSS</option>
                    <option value="Next.js">Next.js</option>
                </select>

                {errors.technologies && (
                    <p className={styles.error}>{errors.technologies.message}</p>
                )}

                <h2>Dodaj swoje CV</h2>

                <input
                    type="file"
                    accept="image/png, image/jpeg"
                    {...register("cv")}
                />
                {errors.cv && (
                    <p className={styles.error}>{errors.cv.message}</p>
                )}

                <div className={styles.checkboxGroup}>
                    <label>
                        <input
                            type="checkbox"
                            {...register("hasExperience")}
                        />
                        Czy masz doświadczenie w programowaniu?
                    </label>

                    {hasExperience && (
                        <ExperienceFields
                            control={control}
                            register={register}
                            watch={watch}
                        />
                    )}
                </div>

                <button
                    type="submit"
                    className={styles.button}
                >
                    Wyślij zgłoszenie
                </button>

                <Modal
                    data={modalData}
                    onClose={() => setModalData(null)}
                />
            </form>
        </>
    );
}