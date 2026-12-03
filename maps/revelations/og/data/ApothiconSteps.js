// Hub accuracy pass 2026-12-03 (sources: CoD Wiki "For The Good Of All" + "Apothicon Servant", read 2026-11-26 in
// zh-notes-1126/ee/revelations.md; codzombiesguides.com Revelations and Gameranx, read 2026-12-03). OG wording kept;
// only sourced locations, counts and requirements were added. `spots` = locations listed under the step.
const apothiconSteps = [
    {
      title: "Tombstones",
      detail: "At Spawn, shoot the 4 tombstones on the floating islands in death order: Richtofen → Dempsey → Takeo → Nikolai (2-3-1-4), one bullet each. Red glow confirms success. Restart from Richtofen if failed."
    },
    {
      title: "Audio Reel 1",
      detail: "Build Keeper Protector. Find triangle rock at a jump pad (Shangri-La, Mob or Verrückt). Crouch on it while the pad is off to start ritual. Protect Keeper for 3 mins. Reel spawns and is placed at Nacht (upstairs, by Jug)."
    },
    {
      title: "Audio Reel 2",
      detail: "Throw Li’l Arnies into the 9 holes inside the Apothicon. Each 3 = 3 Margwas. Kill all to spawn reel on the middle bridge. Use GobbleGums if needed. Place at Kino stage."
    },
    {
      title: "Audio Reel 3",
      detail: "Shoot the 6 bone rocks with a PaP gun, then suck each up with upgraded Apothicon Servant. Shoot the bones upstairs in Nacht again, then SOPHIA’s body for the reel. Place at Origins (top of the Mound).",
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
      detail: "Use all 4 Corruption turrets to hit left blue rock (when facing Nacht); the turret kicks you off on a hit. Activate SOPHIA at Nacht. She powers Kino teleporter."
    },
    {
      title: "Obtain Kronorium",
      detail: "All players stand in Kino teleporter. Take the Kronorium off the bed in Samantha’s room. Place it on the podium on the Kino stage."
    },
    {
      title: "Apothicon Eggs",
      detail: "Find 4 eggs around map (one per player at a time). Place each in a yellow pustule in the acid pool inside Apothicon. Kill 10 zombies near each. They become Gateworms."
    },
    {
      title: "Runes of Creation",
      detail: "Use Gateworms to find hidden Runes. Beeping noise helps: interact where it peaks (no prompt shows). One per player. Grab with same player who placed the Egg."
    },
    {
      title: "Summoning Key",
      detail: "All players stand on the purple circle in the Kino projector room. Match the 4 Apothicon symbols from the Kronorium in boss arena (new order each game). Fight 4 Margwa waves (2 each, +1 per wave in co-op). Pick up Summoning Key."
    },
    {
      title: "EE Objects",
      detail: "Throw Key at 7 EE items around the map (any order). If it bugs, go down or cycle portals to fix. Flash + toy confirms each hit."
    },
    {
      title: "Final Boss: Shadowman",
      detail: "Back through the Kino teleporter. Charge Key on a pedestal (kill ~10 zombies near it). Throw it into SOPHIA to drop his shield. Shoot Shadowman into the statue’s mouth. Interact with Kronorium to finish."
    }
  ];

  export default apothiconSteps;
