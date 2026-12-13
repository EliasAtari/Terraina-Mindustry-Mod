
"use strict";

// Buscar el mod Terraina
const mod = Vars.mods.locateMod("terraina");

if (mod == null) {
    Log.err("[Terraina] No se encontró el mod.");
} else {

    // Buscar los archivos
    const carpeta = mod.root.child("maps");

    const archivoSuperficie =
        carpeta.child("terraina-surface.png");

    const archivoElevacion =
        carpeta.child("terraina-elevation.png");

    // Comprobar que existen
    if (!archivoSuperficie.exists()) {
        Log.err("[Terraina] Falta el mapa de superficie.");
    } else if (!archivoElevacion.exists()) {
        Log.err("[Terraina] Falta el mapa de elevación.");
    } else {

        const Pixmap = Packages.arc.graphics.Pixmap;

        let superficie = null;
        let elevacion = null;

        try {
            superficie = new Pixmap(archivoSuperficie);
            elevacion = new Pixmap(archivoElevacion);

            Log.info(
                "[Terraina] Mapa de superficie: @ x @",
                superficie.width,
                superficie.height
            );

            Log.info(
                "[Terraina] Mapa de elevación: @ x @",
                elevacion.width,
                elevacion.height
            );

            if (
                superficie.width == elevacion.width &&
                superficie.height == elevacion.height
            ) {
                Log.info(
                    "[Terraina] ¡Ambos mapas coinciden!"
                );
            } else {
                Log.err(
                    "[Terraina] ¡Las dimensiones no coinciden!"
                );
            }

        } catch (error) {
            Log.err("[Terraina] Error al leer los mapas:");
            Log.err(error);
        } finally {
            if (superficie != null) superficie.dispose();
            if (elevacion != null) elevacion.dispose();
        }
    }
}
