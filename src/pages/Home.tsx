import { useEffect, useState } from "react";
import Cronometro from "../componentes/Cronometro";
import { obtener_algoritmo } from "../funciones/algoritmos";
import { formato_min_seg_mi } from "../funciones/formato";
import { guardarTiempos, leerTiempos } from "../storage/localStorage";
import styles from "../css/Home.module.css";
import ListaTiempos from "../componentes/ListaTiempos";
import ListaCubos from "../componentes/ListaCubos";

const Home = () => {
  const [tiempo, setTiempo] = useState<number>(0);
  const [activo, setActivo] = useState<boolean>(false);
  const [inicio, setInicio] = useState<number>(0);
  const [tiempoAnterior, setTiempoAnterior] = useState<string>("");
  const [algoritmo, setAlgoritmo] = useState<string>("");
  const [listaTiempos, setListaTiempos] = useState<number[]>([]);
  const [mejor, setMejor] = useState<number>(0);
  const [peor, setPeor] = useState<number>(0);
  const [promedio, setPromedio] = useState<number>(0);
  const [cubo, setCubo] = useState<string>("3x3x3");

  useEffect(() => {
    let intervalo: number | undefined;
    if (activo) {
      intervalo = setInterval(() => {
        setTiempo(Date.now() - inicio);
      }, 10); // actualiza cada 10ms
    } else {
      clearInterval(intervalo);
    }
    return () => clearInterval(intervalo);
  }, [activo, inicio]);

  const obtenerTiempos = async (cuboLocal: string) => {
    console.log("Cubo actual : ", cuboLocal);
    const response = await leerTiempos(cuboLocal);
    response ? setListaTiempos(response) : [];
    obtenerEstadisticas(response);
  };

  const obtenerEstadisticas = (lista: number[]) => {
    if (lista.length >= 2) {
      const newList = lista.sort((a, b) => a - b);
      setMejor(newList[0]);
      setPeor(newList[newList.length - 1]);
    } else {
      setMejor(0);
      setPeor(0);
    }

    if (lista.length >= 5) {
      let sum = 0;

      for (let i = 0; i < lista.length; i++) {
        sum += lista[i];
      }
      setPromedio(sum / lista.length);
    } else {
      setPromedio(0);
    }
  };

  useEffect(() => {
    setAlgoritmo(obtener_algoritmo(cubo));
    obtenerTiempos(cubo);
  }, []);

  useEffect(() => {
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code == "Space") {
        e.preventDefault();
        if (!activo) {
          setInicio(Date.now() - inicio);
          setActivo(true);
        } else {
          console.log(tiempo);
          const formato: string = formato_min_seg_mi(tiempo);
          const nuevoTiempos = listaTiempos;
          nuevoTiempos.push(tiempo);
          setActivo(false);
          setInicio(0);
          setTiempoAnterior(formato);
          setTiempo(0);
          setAlgoritmo(obtener_algoritmo(cubo));
          guardarTiempos(cubo, nuevoTiempos);
          obtenerEstadisticas(listaTiempos);
        }
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => window.removeEventListener("keyup", handleKeyUp);
  }, [activo, tiempo]);

  const formato: string = formato_min_seg_mi(tiempo);

  const deleteElement = async (indexLocal: number) => {
    console.log("index : ", indexLocal);

    if (listaTiempos.length > 0) {
      const newLista = listaTiempos.filter((_, i) => i !== indexLocal);
      console.log(newLista);
      setListaTiempos(newLista);
      await guardarTiempos(cubo, newLista);
      obtenerEstadisticas(newLista);
    }
  };

  const limpiarTodo = async () => {
    await guardarTiempos(cubo, []);
    setListaTiempos([]);
    obtenerEstadisticas(listaTiempos);
  };

  const cuboSeleccionado = (cubo: string) => {
    setCubo(cubo);
    obtenerTiempos(cubo);
    setAlgoritmo(obtener_algoritmo(cubo));
  };

  return (
    <div className={styles.contenedor}>
      <ListaCubos select={cuboSeleccionado} />
      <Cronometro
        tiempo={formato}
        tiempoAnt={tiempoAnterior}
        algoritmo={algoritmo}
      />
      <ListaTiempos
        limpiarTodo={limpiarTodo}
        borrar={deleteElement}
        tiempos={listaTiempos}
        mejor={mejor}
        promedio={promedio}
        peor={peor}
      />
    </div>
  );
};

export default Home;
