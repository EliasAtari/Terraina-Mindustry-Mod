
"use strict";

// obtener Terraina
const terraina = Vars.content.planet("terraina-terraina");

if (terraina != null) {
    terraina.generator =
        new Packages.mindustry.maps.planet.SerpuloPlanetGenerator();
}
