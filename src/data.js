// data.js — oefeningen + algoritmen
// Geen platform-specifieke code → direct herbruikbaar op iOS (React Native / Expo)

export const ALL_EXERCISES = [
  { id:'plank',            name:'Plank',            category:'Anti-rotatie',        emoji:'🔩', baseDuration:35, focus:'Diepe kern & rugstabiliteit',  steps:['Ga op de onderarmen liggen, ellebogen recht onder de schouders.','Hef het lichaam op: rechte lijn van hoofd tot hakken.','Buik aanspannen alsof je een stomp verwacht — blijf rustig ademen.'],                              keyPoints:['Bekken NIET laten zakken of omhoog kantelen','Nek verlengd, kijk recht naar de grond'],        avoid:'Heupen te hoog of te laag — dat ontkoppelt de kern.' },
  { id:'dead-bug',         name:'Dead Bug',          category:'Anti-extensie',       emoji:'🪲', baseDuration:30, focus:'Lage rug bescherming',          steps:['Lig op je rug, armen recht omhoog, knieën 90° boven de heupen.','Druk de lage rug PLAT op de grond — houd dit de hele oefening.','Strek tegelijk rechter arm en linker been. Terug. Wissel kant.'],                         keyPoints:['Lage rug blijft de hele tijd plat op de grond','Tegengesteld: arm links = been rechts'],          avoid:'De lage rug laten loskomen — stop dan meteen en reset.' },
  { id:'bird-dog',         name:'Bird-Dog',          category:'Anti-rotatie',        emoji:'🐦', baseDuration:30, focus:'Balans & kern coördinatie',     steps:['Op handen en knieën: handen onder schouders, knieën onder heupen.','Buik aanspannen, rug waterpas — niet doorhangen.','Strek tegelijk rechter arm en linker been horizontaal. 2 sec vasthouden. Wissel.'],             keyPoints:['Heupen PARALLEL aan de grond — geen rotatie','Arm en been op één lijn, niet hoger dan de romp'], avoid:'De heup optillen aan de kant van het gestrekte been.' },
  { id:'side-plank',       name:'Zijplank',          category:'Laterale stabiliteit',emoji:'📐', baseDuration:25, focus:'Obliques & zijwaartse kern',    steps:['Op de zijkant op één onderarm, elleboog onder de schouder.','Hef de heupen op — rechte lijn van hoofd tot voeten.','Bovenste arm langs lichaam of recht omhoog. Beide kanten gelijkwaardig.'],                       keyPoints:['Heup OMHOOG — niet laten zakken','Geen rotatie van de romp richting de grond'],                 avoid:'De heup laten hangen — dan train je de verkeerde spieren.' },
  { id:'glute-bridge',     name:'Bilbrug',           category:'Heup extensie',       emoji:'🌉', baseDuration:30, focus:'Glutes & heupstabilisatie',     steps:['Lig op je rug, knieën gebogen, voeten plat op heupbreedte.','Duw door de hielen omhoog, span de billen HARD aan bovenaan.','2 sec vasthouden. Gecontroleerd zakken. Herhaal.'],                                          keyPoints:['Billen aanspannen op het hoogste punt — niet de onderrug','Druk door de hielen, niet de tenen'],  avoid:'Via de onderrug omhoog duwen in plaats van via de billen.' },
  { id:'hollow-hold',      name:'Hollow Hold',       category:'Anti-extensie',       emoji:'🍌', baseDuration:25, focus:'Diepe buikspieren & wervelkolom',steps:['Lig op je rug, armen naast het hoofd gestrekt, benen gestrekt.','Druk de lage rug volledig in de grond — geen ruimte eronder.','Til schouders én benen tegelijk een paar cm op. Houd de banaanvorm vast.'],               keyPoints:['Lage rug contact met de grond — niet-onderhandelbaar','Begin met benen hoger als dit te zwaar is'],avoid:'Benen te laag brengen terwijl de rug loskomt van de grond.' },
  { id:'copenhagen-plank', name:'Copenhagen Plank',  category:'Laterale stabiliteit',emoji:'🦵', baseDuration:20, focus:'Adductoren & zijwaartse kern',  steps:['Ga op de zijkant liggen naast een stoel of bank.','Leg de bovenste enkel op de rand, onderarm op de grond. Hef op.','Het onderste been hangt vrij. Beide kanten gelijkwaardig trainen.'],                    keyPoints:['Binnenste been hangt VRIJ — activeert de adductoren','Heup hoog, geen rotatie van de romp'],       avoid:'Onderste been op de grond laten steunen — dat is de makkelijke versie.' },
  { id:'pallof-press',     name:'Pallof Press',      category:'Anti-rotatie',        emoji:'🤜', baseDuration:25, focus:'Rotatieweerstand & zijkern',    steps:['Sta zijwaarts naast een weerstandsband of deur op borsthoogte.','Houd met beide handen voor de borst. Span de kern aan.','Duw armen recht naar voren en houd vast — jij WEERSTAAT de rotatie. Beide kanten.'],       keyPoints:['Schouders recht, kern strak — niet laten draaien','Rustig ademen terwijl je de positie vasthoudt'],avoid:'Te snel bewegen — dit is bewust weerstand bieden, geen snelheidsoefening.' },
  { id:'superman',         name:'Superman Hold',     category:'Rug extensie',        emoji:'🦸', baseDuration:25, focus:'Onderrug & billen',             steps:['Lig op je buik, armen gestrekt voor het hoofd, benen gestrekt.','Til tegelijk beide armen én benen van de grond.','Billen en rugspieren aanspannen — kijk omlaag. 3 sec vasthouden.'],                      keyPoints:['Hoofd in neutrale positie — nek NIET te ver omhoog','Billen aanspannen om de onderrug te beschermen'],avoid:'Alleen het hoofd optillen — de hele romp moet meewerken.' },
]

export const SESSION_SIZE  = 5
export const REST_BASE     = 22
export const REST_SET      = 45
export const DUR_THRESHOLD = 1.5
export const MAX_AUTO_SETS = 9
export const MAX_MULT      = 2.5
export const CATEGORIES    = ['Anti-rotatie','Anti-extensie','Laterale stabiliteit','Heup extensie']
export const DAYS_NL       = ['Ma','Di','Wo','Do','Vr','Za','Zo']
export const DAYS_FULL     = ['Maandag','Dinsdag','Woensdag','Donderdag','Vrijdag','Zaterdag','Zondag']
export const TIME_OPTIONS  = ['06:00','06:30','07:00','07:30','08:00','08:30','09:00','17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00']

export function selectSession(progress) {
  const { totalSessions=0, lastRPE=3, lastExerciseIds=[] } = progress
  let pool = ALL_EXERCISES.filter(ex => !(lastRPE >= 4 && ex.id === 'copenhagen-plank'))
  pool = [...pool].sort((a,b) => (lastExerciseIds.includes(a.id)?1:0) - (lastExerciseIds.includes(b.id)?1:0))
  const selected=[], used=new Set()
  for (const cat of CATEGORIES) {
    const m = pool.find(ex => ex.category===cat && !used.has(ex.id))
    if (m) { selected.push(m); used.add(m.id) }
  }
  const seed = totalSessions+1
  const rest = [...pool.filter(ex=>!used.has(ex.id))].sort((a,b)=>
    ((a.id.charCodeAt(0)*31+seed*17)%100) - ((b.id.charCodeAt(0)*31+seed*17+7)%100))
  for (const ex of rest) { if (selected.length>=SESSION_SIZE) break; selected.push(ex) }
  return selected
}

export function buildQueue(progress) {
  const exs=selectSession(progress), sets=progress.sets
  const exDur=b=>Math.round(b*progress.durationMultiplier)
  const restDur=Math.max(REST_BASE-progress.restReduction,8)
  const q=[]
  for (let s=0;s<sets;s++) {
    if (s>0) q.push({id:`sr-${s}`,name:`Set ${s+1} begint zo`,emoji:'🔄',duration:REST_SET,isRest:true,isSetRest:true,setNumber:s+1,totalSets:sets,focus:`Set ${s} klaar — even bijkomen`,category:'SET RUST',steps:[],keyPoints:[],avoid:''})
    exs.forEach((ex,i)=>{
      q.push({...ex,duration:exDur(ex.baseDuration),isRest:false,isSetRest:false,setNumber:s+1,totalSets:sets})
      if (i<exs.length-1) q.push({id:`r-${s}-${i}`,name:'Rust',emoji:'😮‍💨',duration:restDur,isRest:true,isSetRest:false,setNumber:s+1,totalSets:sets,focus:'Herstel & ademhaling',category:'',steps:[],keyPoints:[],avoid:''})
    })
  }
  return q
}

export function applyRPE(progress, rpe) {
  let { durationMultiplier:m, restReduction:r, sets:s } = progress
  let setsUp = false
  if (rpe <= 2) {
    m = Math.min(m * (rpe===1 ? 1.15 : 1.08), MAX_MULT)
    if (rpe===1) r = Math.min(r+10, 40)
    if (m >= DUR_THRESHOLD && s < MAX_AUTO_SETS) { s++; m=1.0; r=Math.max(r-5,0); setsUp=true }
  } else if (rpe===5) {
    m = Math.max(m*0.90, 0.6)
    r = Math.max(r-5, 0)
  }
  const level = Math.max(1, Math.round((m-0.5)/0.1)+1+(s-1)*6)
  return { ...progress, durationMultiplier:m, restReduction:r, sets:s, level, lastRPE:rpe, lastDate:new Date().toISOString(), totalSessions:progress.totalSessions+1, lastExerciseIds:selectSession(progress).map(e=>e.id), setsUp }
}
