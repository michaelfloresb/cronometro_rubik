export const formato_min_seg_mi = (tiempo: number) => {
    const minutos: number = Math.floor(tiempo / 60000);
    const segundos: number = Math.floor((tiempo % 60000) / 1000);
    const milesimas: number = Math.floor((tiempo % 1000) / 10);
    const formato: string = `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}:${String(milesimas).padStart(2, "0")}`;
    return formato;
}