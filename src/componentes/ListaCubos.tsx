import { useState } from "react";
import styles from "../css/ListaCubos.module.css";

interface Props {
  select: (cubo: string) => void;
}

const CUBOS = ["2x2x2", "3x3x3", "4x4x4", "5x5x5", "6x6x6", "7x7x7"];

const ListaCubos = ({ select }: Props) => {
  const [activo, setActivo] = useState<string>("3x3x3");

  const obtenerCubo = (cubo: string) => {
    select(cubo);
    setActivo(cubo);
  };
  return (
    <div className={styles.contenedor}>
      <div className={styles.contenedorCubos}>
        {CUBOS.map((cubo, index) => (
          <span
            className={cubo === activo ? styles.activado : styles.desactivado}
            key={index}
            onClick={() => obtenerCubo(cubo)}
          >
            {cubo}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ListaCubos;
