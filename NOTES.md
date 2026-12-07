# Build notes
- Queue-3 #7, build-ahead, platform assigned later (next free).
  Platform-agnostic: GitHub workflow prepared locally at
  ~/workspace/kingsland-workflow-render.yml (20 chunks 0-2016,
  env-mode CHUNK_START/CHUNK_END/SCALE, jpeg frames %05d.jpeg,
  stitch image2 -framerate 30 before -i, mux without shortest flag)
  + modal/ folder (adapted from london-beer-flood-short/modal,
  volume kingsland-frames, 2017 frames, 41x50 chunks).
  Repo has NO .github/workflows (workflow added by parent at launch).
- Facts verified 2026-12-07 (Wikipedia/Lyndhurst Historical Society,
  Bowery Boys, contemporary newspaper OCR): 11 Jan 1917 Kingsland
  (Lyndhurst) NJ, Canadian Car & Foundry, fire Building 30, ~500,000
  3-inch shells discharged in 4 hours, plant destroyed, 0 deaths /
  0 injuries, 1,400 workers, Tessie McNamara switchboard heroine
  ("Get out or go up!"), frozen Hackensack escape, 3M shells/month
  for Britain/Russia, suspected sabotage Hinsch/Thummel/Wozniak
  (Fritz Kuhn in brief NOT verified, not used), 1931 commission
  found no German agent caused fire, Germany later paid claims
  without admitting guilt.
- Lightness OK (escape miracle): no bodies, explosions distant /
  empty plant, workers escape, memorial wreath + chimney ending.
- Script 215 words 16 sentences, voice avocado_v2:vdc_3756
  speed135, 67.217s, 2017 frames, words scale 0.9678.
  Mix -14.01 LUFS, true peak -1.41 dBTP, music +3 / SFX -6,
  dropout 35.573-38.858 (first explosion). mix.py interrupted by
  runtime restart after stems cached; finished via lean_mix.py +
  ffmpeg alimiter (same stems/automation).
- Shots: 0-268 hook factory golden, 268-597 setting gate/shells,
  597-806 Building 30 benches+fire (25.197), 806-954 Tessie
  switchboard, 954-1166 evacuation frozen river + first explosion
  kick 37.464, 1166-1503 empty-plant bombardment, 1503-1658
  fireworks-warehouse match analogy, 1658-1876 inquiry,
  1876-2017 ruins/chimney/wreath golden.
- World: factory sheds + chimney + shell stacks + fence + railway
  + frozen river, interior benches/pans/spinning discs/switchboard,
  fireworks crates + match, inquiry table, wreath. Stills inspected
  (90/400/700/880/1020/1300/1580/1750/1950 + fix round
  90/880/1580/1750/1950): cameras pulled back, front golden sun,
  smoke/flash orbs shrunk, Tessie moved in front of bench, ceiling
  added, match/kid reframed, inquiry frontal, river unlit ice blue.
- tsc clean. 5-frame 2K env-mode test frames 100-104 (see below).
- On finish verify exactly 2017 frames, 1440x2560, 30fps, ending,
  blackdetect; numbered delivery + Drive "3D 2k shorts" +
  title/hashtags (parent assigns number/platform).
