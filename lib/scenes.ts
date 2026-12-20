import type { Scene } from "@/types/experience";
import { PHOTOS } from "@/lib/constants";

export const ACT1_SCENES: Scene[] = [
  {
    id: "a1-smile",
    type: "journey",
    theme: "roses",
    label: "Tu alegría",
    title: "Que nunca te falten motivos para sonreír.",
    description:
      "Tu risa, tu humor y esa forma tan tuya de alegrar el día de quienes te rodean.",
    image: PHOTOS.sonrisa,
    imagePosition: "center 20%",
    duration: 10000,
  },
  {
    id: "a1-nature",
    type: "journey",
    theme: "sky",
    label: "Lo que te hace feliz",
    title: "Que sigas asombrándote con la vida.",
    description:
      "Plantas, animalitos y pequeños detalles: ojalá este nuevo año te regale muchos momentos así de bonitos.",
    image: PHOTOS.brocoli,
    imagePosition: "center 30%",
    duration: 10000,
  },
  {
    id: "a1-animals",
    type: "journey",
    theme: "travel",
    label: "Tu lado más tierno",
    title: "Que nunca te falte esa compañía que tanto quieres.",
    description:
      "Porque se nota cuánto cariño le pones a los animalitos, y eso habla de tu corazón.",
    image: PHOTOS.mascota,
    imagePosition: "center 25%",
    duration: 10000,
  },
  {
    id: "a1-biology",
    type: "journey",
    theme: "quote",
    label: "Tu camino",
    title: "Que sigas descubriendo la vida en cada detalle.",
    description:
      "Como bióloga, tienes esa mirada curiosa que encuentra maravillas donde otros solo ven lo cotidiano.",
    image: PHOTOS.laboratorio,
    imagePosition: "center 20%",
    duration: 10000,
  },
  {
    id: "a1-birthday",
    type: "journey",
    theme: "cake",
    label: "Hoy es tu día",
    title: "Hoy celebramos tus 23 años, Lisss.",
    description:
      "Celebramos a una persona alegre, graciosa, amable, solidaria y humilde. Que este día sea tan bonito como tú.",
    image: PHOTOS.retrato,
    imagePosition: "center 30%",
    duration: 10000,
  },
  {
    id: "a1-gate",
    type: "gate",
    title: "Aún queda un pequeño detalle...",
    subtitle: "Antes de terminar este viaje, hay unas palabras que quisiera decirte.",
    buttonLabel: "Leer mensaje",
    image: PHOTOS.laboratorio2,
    duration: 0,
  },
];
