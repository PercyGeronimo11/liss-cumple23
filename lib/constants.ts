export const COLORS = {
  deepBlack: "#080808",
  white: "#FAFAFA",
  cream: "#F5F0E8",
  softGold: "#C9A962",
  pastelPink: "#E8D5D5",
  mutedGray: "#6B6B6B",
  glass: "rgba(255, 255, 255, 0.04)",
  glassBorder: "rgba(255, 255, 255, 0.08)",
} as const;

export const AUDIO = {
  introSrc: "/audio/intro.mp3",
  recuerdosSrc: "/audio/recuerdos.mp3",
  defaultVolume: 0.7,
  fadeDuration: 1200,
} as const;

export const PHOTOS = {
  principal: "/photos/lisss/principal.png",
  sonrisa: "/photos/lisss/sonrisa.png",
  mascota: "/photos/lisss/mascota.png",
  brocoli: "/photos/lisss/brocoli.png",
  laboratorio: "/photos/lisss/laboratorio.png",
  laboratorio2: "/photos/lisss/laboratorio2.png",
  retrato: "/photos/lisss/retrato.png",
} as const;

export const COVER = {
  backgroundImage:
    "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1920&q=80",
  photoSrc: PHOTOS.principal,
  photoAlt: "Lisbeth Borda Riveros",
  eyebrow: "Para Lisss",
  title: "Un pequeño detalle",
  subtitle: "Por tu cumpleaños. Espero que disfrutes este recorrido.",
  buttonLabel: "Iniciar",
} as const;

export const BOOT = {
  photoSrc: PHOTOS.principal,
  photoRevealIndex: 3, // "Identidad verificada..."
} as const;

export const BOOT_SEQUENCE = [
  "Iniciando sistema...",
  "Buscando una fecha especial...",
  "Registro encontrado.",
  "Identidad verificada: Lisbeth Borda Riveros",
  "Nació un 20 de diciembre de 2003.",
  "Hoy celebra 23 años.",
  "Bióloga: curiosa, dedicada y enamorada de la vida.",
  "Alegre, graciosa, amable, solidaria y humilde.",
  "Cargando deseos para este nuevo año...",
  "Todo está listo.",
] as const;

export const FINAL_MESSAGE = {
  paragraphs: [
    "Hoy 20 de diciembre del 2026, siendo un día muy especial para ti 🎉...",
    "Quise darte este pequeño detalle; espero te haya sacado una sonrisa y haga de este cumpleaños un día un poco más especial.",
    "Lisss, gracias por ser esa amiga alegre, graciosa y de buen corazón. Tu forma de ser, tan amable, solidaria y humilde, hace más bonito el día de quienes te rodean.",
    "Que estos 23 años vengan con salud, alegría, nuevos descubrimientos y muchos motivos para seguir sonriendo. Te deseo, de corazón, que seas muy feliz.",
    "Feliz cumpleaños, Lisbeth!",
  ],
  signature: "— Percy Geronimo",
} as const;

export const SITE = {
  title: "Para Lisss",
  description: "Un pequeño detalle por tu cumpleaños.",
  ogImage:
    "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1200&q=80",
} as const;
