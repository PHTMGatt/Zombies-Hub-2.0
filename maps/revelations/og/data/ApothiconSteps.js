// Hub accuracy pass 2026-12-03 (sources: CoD Wiki "For The Good Of All" + "Apothicon Servant", read 2026-11-26 in
// zh-notes-1126/ee/revelations.md; codzombiesguides.com Revelations and Gameranx, read 2026-12-03). OG wording kept;
// only sourced locations, counts and requirements were added. `spots` = locations listed under the step.
const apothiconSteps = [
    {
      title: "Tombstones",
      detail: "Shoot the 4 Spawn tombstones on the floating islands in death order: Richtofen → Dempsey → Takeo → Nikolai (2-3-1-4), one bullet each. Red glow = success; if wrong, restart from Richtofen."
    },
    {
      title: "Audio Reel 1",
      detail: "Build Keeper Protector. Crouch on the triangle rock at a jump pad (Shangri-La, Mob or Verrückt) while the pad is off. Protect Keeper for 3 mins. Place the reel at Nacht (upstairs, by Jug)."
    },
    {
      title: "Audio Reel 2",
      detail: "Throw Li’l Arnies into the 9 Apothicon holes. Each 3 = 3 Margwas; kill them all. Reel spawns on the middle bridge; place it at the Kino stage. Use GobbleGums if needed."
    },
    {
      title: "Audio Reel 3",
      detail: "Shoot the 6 bone rocks with a PaP gun, then suck each up with the upgraded Servant. Shoot the bones upstairs in Nacht again, then SOPHIA’s body. Place the reel at Origins (top of the Mound).",
      spots: [
        { area: "Spawn", where: "Inside the church, above a candle" },
        { area: "Shangri-La", where: "Above Stamin-Up" },
        { area: "Verrückt", where: "Left of the Corruption Engine, by the waterfall" },
        { area: "Nacht", where: "Ruined ceiling above the Der Eisendrache portal" },
        { area: "Der Eisendrache", where: "3rd wall of the wall run (low gravity on)" },
        { area: "Origins", where: "Outside the map, by the Giant footprint past the VMP fence" },
      ]
    },
    {
      title: "Materialize SOPHIA",
      detail: "Hit the left blue rock (facing Nacht) with all 4 Corruption turrets; a hit kicks you off. Activate SOPHIA at Nacht. She powers the Kino teleporter."
    },
    {
      title: "Obtain Kronorium",
      detail: "All players stand in the Kino teleporter. Take the Kronorium off the bed in Samantha’s room; place it on the Kino stage podium."
    },
    {
      title: "Apothicon Eggs",
      detail: "Find 4 eggs (one per player at a time). Place each in a yellow pustule in the Apothicon acid pool. Kill 10 zombies near each to make Gateworms."
    },
    {
      title: "Runes of Creation",
      detail: "Use Gateworms to find hidden Runes: interact where the beeping peaks (no prompt shows). One per player, grabbed by whoever placed the egg."
    },
    {
      title: "Summoning Key",
      detail: "All players stand on the purple circle in the Kino projector room. Match the 4 Apothicon symbols from the Kronorium in the arena (new order each game). Beat 4 Margwa waves (2 each, +1 per wave in co-op). Pick up the Summoning Key."
    },
    {
      title: "EE Objects",
      detail: "Throw the Key at 7 EE items (any order). Flash + toy confirms each hit. If it bugs, go down or cycle portals."
    },
    {
      title: "Final Boss: Shadowman",
      detail: "Charge the Key on a pedestal (~10 kills near it). Throw it into SOPHIA to drop his shield. Shoot Shadowman into the statue’s mouth. Interact with the Kronorium."
    }
  ];

  export default apothiconSteps;
