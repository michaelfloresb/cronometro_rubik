import styles from "../css/Cronometro.module.css";

interface Props {
  tiempo: string;
  tiempoAnt: string;
  algoritmo: string;
}

const Cronometro = ({ tiempo, tiempoAnt, algoritmo }: Props) => {
  return (
    <div className={styles.contenedor}>
      <span className={styles.tiempo}>{tiempo}</span>
      <span className={styles.tiempoAnt}>{tiempoAnt}</span>
      <span className={styles.tiempoAnt}>
        {"preciona la BARRA ESPACIADORA para comenzar/parar"}
      </span>
      <span className={styles.algoritmo}>{algoritmo}</span>
    </div>
  );
};

export default Cronometro;
