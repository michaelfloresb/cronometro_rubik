# SolvTime - Cronómetro para Cubos de Rubik

**SolvTime** es una herramienta de cronometraje profesional diseñada para speedcubers. Permite registrar y analizar tiempos de resolución para cubos desde el 2x2x2 hasta el 7x7x7, proporcionando estadísticas clave y scrambles automáticos para cada categoría.

---

## 📸 Vista de la Aplicación

![SolvTime Dashboard](URL_DE_TU_IMAGEN_AQUI)

---

## ✨ Características

* **Soporte Multicubo:** Categorías específicas para cubos 2x2, 3x3, 4x4, 5x5, 6x6 y 7x7.
* **Historial Independiente:** Cada tipo de cubo guarda su propia lista de tiempos de forma persistente.
* **Estadísticas en Tiempo Real:** * **Best & Worst:** Visualiza instantáneamente tu mejor y peor tiempo.
    * **Average of 5 (Ao5):** Cálculo automático del promedio tras completar 5 resoluciones.
* **Generador de Scrambles:** Algoritmo aleatorio generado automáticamente al finalizar cada resolución para preparar el siguiente intento.
* **Gestión de Tiempos:** * Elimina resoluciones específicas del historial si hubo algún error.
    * Opción de "Limpiar Todo" para reiniciar las estadísticas de la categoría actual.
* **Interfaz Minimalista:** Diseño de pantalla única optimizado para la concentración.

---

## 🛠️ Stack Tecnológico

* **Frontend:** React.js
* **Lenguaje:** TypeScript (Tipado fuerte para manejo de tiempos y categorías)
* **Estilos:** CSS Modules (`.module.css`) para un diseño modular y limpio.
* **Herramienta de Construcción:** Vite (Para un desarrollo ultrarrápido).

---

## 🚀 Instalación y Uso

Para ejecutar este proyecto en tu entorno local:

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/tu-usuario/solvtime.git](https://github.com/tu-usuario/solvtime.git)
    cd solvtime
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Iniciar servidor de desarrollo:**
    ```bash
    npm run dev
    ```

---

## 📋 Funcionamiento del Cronómetro

1.  **Selección:** Elige el cubo que vas a armar en la barra superior.
2.  **Preparación:** Visualiza el algoritmo de desorden (scramble) generado.
3.  **Acción:** Usa la **Barra Espaciadora** para iniciar y detener el cronómetro.
4.  **Análisis:** El tiempo se guardará automáticamente en el historial derecho y actualizará tus récords.

---

**¿Deseas que añada alguna sección técnica sobre cómo generas los algoritmos de scramble o cómo manejas el almacenamiento local?**