
"use strict";

const Team = Packages.mindustry.game.Team;
const Color = Packages.arc.graphics.Color;

// Sharded => Jugador
Team.Sharded.setPalette(
  Color.value0f("FFD37F"),
  Color.value0f("EAB678"),
  Color.value0f("D4816B")
  );
// Clarox => Enemigo principal
Team.Clarox.setPalette(
  Color.value0f("80543A"),
  Color.value0f("A8754F"),
  Color.value0f("D2A77D")
  );
