import styles from "../css/ListaTiempos.module.css";
import { formato_min_seg_mi } from "../funciones/formato";
import { FaHistory } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { TbMoodEmpty } from "react-icons/tb";

interface Props {
  tiempos: number[];
  mejor: number;
  peor: number;
  promedio: number;
  borrar: (index: number) => void;
  limpiarTodo: () => void;
}

const ListaTiempos = ({
  tiempos,
  mejor,
  peor,
  promedio,
  borrar,
  limpiarTodo,
}: Props) => {
  return (
    <div className={styles.contenedor}>
      <div className={styles.header}>
        <div className={styles.contenedorHistorial}>
          <FaHistory />
          <span>Historial</span>
        </div>
        <span onClick={limpiarTodo} className={styles.limpiar}>
          LIMPIAR TODO
        </span>
      </div>
      <div className={styles.estadisticas}>
        <div className={styles.estadisticasInfo}>
          <span className={styles.titulo}>MEJOR</span>
          <span className={styles.mejor}>{formato_min_seg_mi(mejor)}</span>
        </div>
        <div className={styles.estadisticasInfo}>
          <span className={styles.titulo}>A05</span>
          <span className={styles.promedio}>
            {formato_min_seg_mi(promedio)}
          </span>
        </div>
        <div className={styles.estadisticasInfo}>
          <span className={styles.titulo}>PEOR</span>
          <span className={styles.peor}>{formato_min_seg_mi(peor)}</span>
        </div>
      </div>
      <div className={styles.contenedorTiempos}>
        {tiempos.length > 0 ? (
          <div className={styles.contenedorLista}>
            {tiempos.map((tiempo, index) => (
              <div className={styles.contenedorTiempo} key={index}>
                <span className={styles.index}>{index + 1}</span>
                <span className={styles.tiempo}>
                  {formato_min_seg_mi(tiempo)}
                </span>
                <div onClick={() => borrar(index)} className={styles.boton}>
                  <FaTrash />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.sinTiempos}>
            <span>NO HAY TIEMPOS</span>
            <div className={styles.iconoVacio}>
              <TbMoodEmpty />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListaTiempos;
