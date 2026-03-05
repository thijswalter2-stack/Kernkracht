# 🚴 KernKracht — Wielrenner Core Training

Installeerbare Android PWA. Alles lokaal op het apparaat — geen account, geen cloud, geen internet nodig na installatie.

---

## Op Android installeren (3 stappen)

### Stap 1 — Bouw de app (eenmalig, op je computer)
Vereiste: **Node.js 18+** → https://nodejs.org

```bash
npm install
npm run build
```

### Stap 2 — Zet online (makkelijkst: Netlify gratis)
1. Ga naar **https://app.netlify.com/drop**
2. Sleep de `dist/` map naar de pagina
3. Je krijgt een URL zoals `https://kernkracht-xyz.netlify.app`

Of lokaal testen op hetzelfde wifi:
```bash
npm run preview
# → Network: http://192.168.x.x:4173
```

### Stap 3 — Installeer op Android
1. Open de URL in **Chrome** op je Android
2. Tik op **⋮ → App installeren**
3. ✅ Staat op je startscherm, werkt offline

---

## Wat wordt opgeslagen (lokaal op je telefoon)

Alles in `localStorage` onder de sleutel `kernkracht-v1`:

| Veld | Beschrijving |
|------|-------------|
| `level` | Huidig niveau |
| `durationMultiplier` | Oefening-duur factor (1.0 = 100%) |
| `restReduction` | Verkorting rusttijd in seconden |
| `sets` | Huidig aantal sets (1-9) |
| `totalSessions` | Totaal aantal voltooide sessies |
| `lastRPE` | Laatste RPE score |
| `lastDate` | Datum laatste training |
| `lastExerciseIds` | Oefeningen van vorige sessie (voor rotatie) |
| `reminderDays` | Trainingsdagen (0=ma … 6=zo) |
| `reminderTime` | Herinneringstijd (bijv. "07:00") |
| `reminderEnabled` | Meldingen aan/uit |

---

## Progressie-systeem

**Fase 1 — Duur opbouwen** (sets blijft gelijk):
- RPE 1: duur +15%, rust -10s
- RPE 2: duur +8%
- RPE 3/4: geen aanpassing
- RPE 5: duur -10%, rust +5s

**Fase 2 — Sets omhoog** (als duur ≥ 150%):
- Sets +1, duur reset naar 100%
- Nieuwe cyclus begint

Maximum: 9 sets. De draaiknop op het dashboard overschrijft het automatische aantal altijd handmatig.

---

## Technische stack
- React 18 + Vite 5
- vite-plugin-pwa (Workbox service worker, offline cache)
- Web Speech API (Nederlandse vrouwenstem)
- Notification API (Android meldingen)
- localStorage (volledige persistentie)
