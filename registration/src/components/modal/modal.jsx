import styles from "./modal.module.css";

export default function Modal({ data, onClose }) {
    if (!data) return null;

    const cvFile = data.cv?.[0];
    const cvPreview = cvFile ? URL.createObjectURL(cvFile) : null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>

                <h1 className={styles.title}>Dane z formularza:</h1>

                <h2>Dane osobowe:</h2>
                <p><b>Imię:</b> {data.firstName}</p>
                <p><b>Nazwisko:</b> {data.lastName}</p>
                <p><b>Email:</b> {data.email}</p>
                <p><b>Telefon:</b> {data.phone}</p>

                <h2>Doświadczenie w programowaniu:</h2>
                {data.hasExperience && data.experience?.length > 0 && (
                    <>
                        <ul>
                            {data.experience.map((exp, index) => (
                                <li key={index}>
                                    {exp.technology} - poziom {exp.level}
                                </li>
                            ))}
                        </ul>
                    </>
                )}

                <h2>Preferencje kursu</h2>
                <p><b>Typ kursu:</b> {data.courseType}</p>

                <p><b>Preferowane technologie:</b></p>
                <ul>
                    {data.technologies.map((tech) => (
                        <li key={tech}>{tech}</li>
                    ))}
                </ul>

                {cvPreview && (
                    <>
                        <h2>Curriculum vitae:</h2>
                        <div className={styles.center}>
                            <img src={cvPreview}
                                alt="Podgląd CV"
                                className={styles.cvImage}
                            />
                        </div>
                    </>
                )}

                <br></br>
                <div className={styles.right}>
                    <button
                        className={styles.closeButton}
                        onClick={onClose}
                    >
                        Zamknij
                    </button>
                </div>
            </div>
        </div>
    );
}