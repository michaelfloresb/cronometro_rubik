



export const guardarTiempos = async (cubo: string, tiempos: number[]) => {
    try {

        await localStorage.setItem(cubo, JSON.stringify(tiempos))

    } catch (error) {
        console.log("Error en guardar tiempos")
    }

}

export const leerTiempos = async (cubo: string): Promise<number[]> => {
    try {
        const response = await localStorage.getItem(cubo);
        return response ? JSON.parse(response) as number[] : [];
    } catch (error) {
        console.log(error, "Error en leerTiempos")
        return []
    }
}