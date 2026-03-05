import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema } from "../../schemas/formSchema";
import styles from "./form.module.css";

export default function Form() {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = (data) => {
        console.log(data);
    };

    return (
        <form className={styles.formContainer} onSubmit={handleSubmit(onSubmit)}>
            <h2>Dane osobowe</h2>

            <input className={styles.input}
                placeholder="Imię"
                {...register("firstName")}
            />
            {errors.firstName && <p>{errors.firstName.message}</p>}

            <input className={styles.input}
                placeholder="Nazwisko"
                {...register("lastName")}
            />
            {errors.lastName && <p>{errors.lastName.message}</p>}

            <input className={styles.input}
                placeholder="Email"
                {...register("email")}
            />
            {errors.email && <p>{errors.email.message}</p>}

            <input className={styles.input}
                placeholder="Telefon"
                {...register("phone")}
            />
            {errors.phone && <p>{errors.phone.message}</p>}

            <button type="submit" className={styles.button}>
                Wyślij
            </button>
        </form>
    );
}