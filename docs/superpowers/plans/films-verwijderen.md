# Films om te verwijderen in Supabase (bucket `films`)

Stand 11 dec, cache v582. Deze mappen gebruikt de app niet meer (ze staan niet in manifest.json). Verwijderen kan in het Supabase-dashboard: Storage, bucket `films`, map selecteren, Delete. Elke map bevat `nl.mp4` en `en.mp4`.

- eng.lines.control
- eng.lines.design
- eng.lines.errorproof
- eng.lines.variants
- eng.machining.drilling
- eng.machining.milling
- eng.machining.overview
- eng.machining.tooling
- eng.machining.turning
- eng.moulding.moulds
- eng.moulding.setting
- pm.agile.kanban

Niet verwijderen: eng.joining.bolting, eng.joining.bonding en eng.lines.robots. Die houden hun id en worden overschreven door de nieuwe render.

## Erbij (12 dec, stap 6 en 7)

Vier mappen in de bucket `films` zijn niet meer in gebruik:

- eng.maintenance.failure
- eng.mechanics.tensile
- eng.power.motor
- eng.quality.tolerance

(eng.mechanics.load had geen video in de opslag.) Niet verwijderen: eng.quality.spc, eng.gridplanning.loadflow, eng.switchgear.devices, eng.gridbasics.load en eng.gridbasics.congestion. Die houden hun id en worden overschreven door de nieuwe render.
