




export const obtener_algoritmo = (cubo: string) => {
    const movimientos = ["U", "F", "R", "L", "D", "B"]
    const complementos = ["", "2", "'"]

    let algoritmo = ""
    let cantidad = 0

    cantidad = cubo == "2x2x2" ? 10 :
        cantidad = cubo == "3x3x3" ? 15 :
            cantidad = cubo == "4x4x4" ? 20 :
                cantidad = cubo == "5x5x5" ? 25 :
                    cantidad = cubo == "6x6x6" ? 30 :
                        cantidad = cubo == "7x7x7" ? 35 : 0



    for (let i = 0; i < cantidad; i += 1) {




        if (cubo == "2x2x2" || cubo == "3x3x3" || cubo == "4x4x4" || cubo == "5x5x5") {
            let index = Math.floor(Math.random() * 6);
            algoritmo += movimientos[index]
            if (cubo == "4x4x4" || cubo == "5x5x5") {
                let index = Math.floor(Math.random() * 2);
                algoritmo += index === 0 ? "w" : ""
            }

        } else {
            let index = Math.floor(Math.random() * 11);
            let capa = index < 2 ? true : false
            algoritmo += capa ? "3" : ""
            index = Math.floor(Math.random() * 6);
            algoritmo += movimientos[index]
            algoritmo += capa ? "w" : ""

        }

        let index = Math.floor(Math.random() * complementos.length);
        algoritmo += complementos[index]

        algoritmo += " "

    }



    return algoritmo;
}