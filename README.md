# Experiencia de Cumpleaños

Experiencia cinematográfica interactiva en formato horizontal, construida con Next.js 15, Framer Motion y Howler.js.

## Inicio rápido

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). En móvil, usa modo horizontal (landscape) para la mejor experiencia.

## Flujo

1. **Portada** — "Iniciar" (empieza música `intro.mp3`)
2. **Boot** — Terminal de carga en español
3. **Acto I** — Escenas con fotos + `intro.mp3`
4. **Pausa** — Botón para leer el mensaje final + `recuerdos.mp3`
5. **Final** — Feliz cumpleaños, confetti y estrellas

## Assets

```
public/audio/intro.mp3
public/audio/recuerdos.mp3
public/photos/lisss/principal.png
public/photos/lisss/sonrisa.png
public/photos/lisss/brocoli.png
public/photos/lisss/mascota.png
public/photos/lisss/laboratorio.png
public/photos/lisss/laboratorio2.png
public/photos/lisss/retrato.png
```

## Controles

- Anterior / Pausar / Siguiente
- Volumen y silencio
- Sin tap para saltar escenas

## Despliegue

```bash
npm run build
```

Listo para Vercel sin configuración adicional.
