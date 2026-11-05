// Regenerates the downloadable CVs (public/Julian-Munoz-CV-EN.pdf and -ES.pdf).
// Edit the EN / ES objects below, then run: npm run cv
import React from "react";
import { Document, Page, Text, View, StyleSheet, renderToFile } from "@react-pdf/renderer";
const h = React.createElement;

const contact = "rokert34@gmail.com · juliandavidmr.com · linkedin.com/in/julian-david-munoz-rodriguez · github.com/Rokert";

const EN = {
  file: "Julian-Munoz-CV-EN.pdf",
  headline: "Senior Interactive Developer · Unity, C#, VR/AR · React, Three.js, WebGPU",
  contact2: "Medellín, Colombia · Spanish citizen · Available remotely",
  profileT: "PROFILE",
  profile: "Developer with 12 years of experience in video games and VR/AR training simulators with Unity and C#. I built industrial and aviation simulators with physical hardware integration, plus multiplayer games and real-time shader tools. I also bring 3D to the web (WebGPU, React Three Fiber, GLSL). Clients include Nutresa, Grupo Éxito, Isagen, Bancolombia and international studios. I use AI assistants in my daily development workflow.",
  expT: "EXPERIENCE",
  jobs: [
    { title: "Medea Interactiva — Video Game & Virtual Content Developer", meta: "Feb 2014 – Jun 2022 · Envigado, Colombia", items: [
      ["Cabin fire simulator, Airbus A320 (2015):", " lead programmer. A physical extinguisher with Arduino, gyroscope and accelerometer controlled the virtual extinguisher in Unity, viewed in VR (Oculus SDK). ", "Unity, C#, Arduino, Oculus SDK."],
      ["VR Technical Maintenance (2019–2021):", " VR trainer for industrial maintenance technicians. Developer."],
      ["VR Meat Cutting (2020–2021):", " VR simulator for hygienic meat-cutting training. Developer."],
      ["VR driving simulator, industrial simulation and a VR experience for Novaventa:", " developer on all three."],
      ["Leadership Serious Game (2018–2020):", " decision-making game with advanced analytics."],
      ["Cafet (2017–2019):", " video game, VR and AR about coffee and entrepreneurship."],
      [null, "Mobile, PC and WebGL apps; gamified SCORM 1.2 courses (Nutresa, Grupo Éxito, Isagen, Bancolombia); mobile apps with Flutter."],
    ]},
    { title: "Makata Studio — Game Dev & Creative Developer", meta: "Jun 2022 – Sep 2026 · Medellín, Colombia", items: [
      ["Cosmodinos (2022–2023):", " real-time multiplayer PC game, up to 20 players, with lobby and two game modes. ", "Unity, C#, Photon PUN2."],
      ["Meltyn (2025–2026):", " real-time material and shader preview environment for the modeling team. ", "Unity, ShaderLab, HLSL."],
      ["TROVE (2025–2026):", " 3D collectible card system in WebGPU with custom shaders and a native iOS port in Swift."],
      ["Larkboard (2026):", " asset review platform with a custom TypeScript renderer and in-browser H.264 encoding (WebCodecs)."],
      [null, "Web products with interactive 3D (Peer, makata.tv, Infini, Rhezo) and the WeMoms iOS app with SceneKit."],
    ]},
  ],
  persT: "PERSONAL PROJECTS",
  pers: [
    { title: "Bat Experience VR", meta: "2022 – present", text: "VR experience for Meta Quest about agave pollination by bats, with flight mechanics, a pollination system and VFX. ", stack: "Unity, C#, XR Interaction Toolkit, OpenXR." },
    { title: "EchoCave", meta: "2026 – present", text: "Grid puzzle game for WebGL and Android, in development with a public playtest on itch.io. Game rules in pure, unit-tested C#. ", stack: "Unity 6, C#, URP, UI Toolkit." },
    { title: "RokertCore", meta: "open source · MIT", text: "UPM package of reusable game patterns (service locator, event bus, state machine, undoable commands, object pool) with EditMode tests. ", stack: "Unity, C#, UPM." },
  ],
  skillsT: "SKILLS",
  skills: [
    ["XR & games:", "Unity, C#, XR Interaction Toolkit, OpenXR, Oculus SDK, Meta Quest, VR/AR, multiplayer (Photon PUN2, Netcode for GameObjects), ShaderLab, HLSL, hardware integration (Arduino)"],
    ["3D & web:", "WebGPU, GLSL, Three.js, React Three Fiber, React, TypeScript, Next.js, GSAP"],
    ["Backend & mobile:", "Node.js, Supabase, AWS, Firebase, Swift/SwiftUI, Flutter, Git"],
    ["Languages:", "Spanish native · English B1"],
  ],
  eduT: "EDUCATION & COURSES",
  edu: [
    "SENA · Specialization in Mobile Application Development · Medellín, 2016–2018",
    "SENA · Technologist in Video Game Development · 2012–2014",
    "Design Patterns for Video Games with Unity 3D · Udemy (2024)",
    "Build a Multiplayer FPS Shooter with Unity and Photon PUN2 · Udemy (2022)",
    "Programming Design Patterns For Unity · Udemy (2022)",
  ],
};

const ES = {
  file: "Julian-Munoz-CV-ES.pdf",
  headline: "Desarrollador Interactivo Senior · Unity, C#, VR/AR · React, Three.js, WebGPU",
  contact2: "Medellín, Colombia · Nacionalidad española · Disponible en remoto",
  profileT: "PERFIL",
  profile: "Desarrollador con 12 años de experiencia en videojuegos y simuladores de entrenamiento VR/AR con Unity y C#. Desarrollé simuladores industriales y de aviación, con integración de hardware físico, además de juegos multijugador y herramientas de shaders en tiempo real. También llevo 3D a la web (WebGPU, React Three Fiber, GLSL). Clientes: Nutresa, Grupo Éxito, Isagen, Bancolombia y estudios internacionales. Uso asistentes de IA en mi flujo diario de desarrollo.",
  expT: "EXPERIENCIA",
  jobs: [
    { title: "Medea Interactiva — Desarrollador de Videojuegos y Contenidos Virtuales", meta: "Feb 2014 – Jun 2022 · Envigado, Colombia", items: [
      ["Simulador de incendio en cabina, Airbus A320 (2015):", " programador principal. Un extintor físico con Arduino, giroscopio y acelerómetro controlaba el extintor virtual en Unity, con visualización en VR (Oculus SDK). ", "Unity, C#, Arduino, Oculus SDK."],
      ["VR Mantenimiento Técnico (2019–2021):", " entrenador VR para operarios de mantenimiento industrial. Desarrollador."],
      ["VR Corte de Carnes (2020–2021):", " simulador VR para entrenamiento en corte higiénico de carnes. Desarrollador."],
      ["Simulador de conducción VR, simulación industrial y experiencia VR para Novaventa:", " desarrollador en los tres."],
      ["Serious Game Liderazgo (2018–2020):", " videojuego de toma de decisiones con analítica avanzada."],
      ["Cafet (2017–2019):", " videojuego, VR y AR sobre café y emprendimiento."],
      [null, "Aplicaciones para móvil, PC y WebGL; cursos gamificados SCORM 1.2 (Nutresa, Grupo Éxito, Isagen, Bancolombia); apps móviles con Flutter."],
    ]},
    { title: "Makata Studio — Game Dev & Creative Developer", meta: "Jun 2022 – Sep 2026 · Medellín, Colombia", items: [
      ["Cosmodinos (2022–2023):", " juego PC multijugador en tiempo real, hasta 20 jugadores, con lobby y dos modos de juego. ", "Unity, C#, Photon PUN2."],
      ["Meltyn (2025–2026):", " entorno de preview de materiales y shaders en tiempo real para el equipo de modelado. ", "Unity, ShaderLab, HLSL."],
      ["TROVE (2025–2026):", " sistema 3D de cartas coleccionables en WebGPU con shaders custom y puerto nativo a iOS en Swift."],
      ["Larkboard (2026):", " plataforma de revisión de assets con renderer propio en TypeScript y codificación H.264 en el navegador (WebCodecs)."],
      [null, "Sitios y productos web con 3D interactivo (Peer, makata.tv, Infini, Rhezo) y app iOS WeMoms con SceneKit."],
    ]},
  ],
  persT: "PROYECTOS PERSONALES",
  pers: [
    { title: "Bat Experience VR", meta: "2022 – actualidad", text: "Experiencia VR para Meta Quest sobre la polinización de agaves por murciélagos, con mecánicas de vuelo, sistema de polinización y VFX. ", stack: "Unity, C#, XR Interaction Toolkit, OpenXR." },
    { title: "EchoCave", meta: "2026 – actualidad", text: "Juego de puzzle en cuadrícula para WebGL y Android, en desarrollo con playtest público en itch.io. Reglas del juego en C# puro con tests unitarios. ", stack: "Unity 6, C#, URP, UI Toolkit." },
    { title: "RokertCore", meta: "open source · MIT", text: "Paquete UPM de patrones reutilizables para juegos (service locator, event bus, máquina de estados, comandos con undo, object pool) con tests EditMode. ", stack: "Unity, C#, UPM." },
  ],
  skillsT: "HABILIDADES",
  skills: [
    ["XR y juegos:", "Unity, C#, XR Interaction Toolkit, OpenXR, Oculus SDK, Meta Quest, VR/AR, multijugador (Photon PUN2, Netcode for GameObjects), ShaderLab, HLSL, integración de hardware (Arduino)"],
    ["3D y web:", "WebGPU, GLSL, Three.js, React Three Fiber, React, TypeScript, Next.js, GSAP"],
    ["Backend y móvil:", "Node.js, Supabase, AWS, Firebase, Swift/SwiftUI, Flutter, Git"],
    ["Idiomas:", "Español nativo · Inglés B1"],
  ],
  eduT: "EDUCACIÓN Y CURSOS",
  edu: [
    "SENA · Especialización en Desarrollo de Aplicaciones para Dispositivos Móviles · Medellín, 2016–2018",
    "SENA · Tecnólogo en Desarrollo de Videojuegos · 2012–2014",
    "Patrones de diseño para Videojuegos con Unity 3D · Udemy (2024)",
    "Crea un Shooter Multijugador FPS con Unity y Photon PUN2 · Udemy (2022)",
    "Programming Design Patterns For Unity · Udemy (2022)",
  ],
};

const DARK = "#111111", GRAY = "#555555", ACC = "#2b2b5e";
const s = StyleSheet.create({
  page: { paddingTop: 34, paddingBottom: 28, paddingHorizontal: 42, fontSize: 8.8, fontFamily: "Helvetica", color: DARK, lineHeight: 1.3 },
  name: { fontSize: 21, fontFamily: "Helvetica-Bold", lineHeight: 1.1 },
  headline: { fontSize: 10.5, fontFamily: "Helvetica-Bold", color: ACC, marginTop: 3 },
  contact: { fontSize: 8, color: GRAY, marginTop: 4 },
  sec: { fontSize: 8.6, fontFamily: "Helvetica-Bold", letterSpacing: 1.2, marginTop: 9, paddingBottom: 2, borderBottomWidth: 0.8, borderBottomColor: "#888", marginBottom: 4 },
  row: { flexDirection: "row", justifyContent: "space-between", marginTop: 3 },
  jt: { fontFamily: "Helvetica-Bold", flex: 1, paddingRight: 8 },
  meta: { color: GRAY, fontSize: 8 },
  bl: { flexDirection: "row", marginTop: 1.5 },
  dot: { width: 10 },
  b: { fontFamily: "Helvetica-Bold" },
  i: { fontFamily: "Helvetica-Oblique" },
  sk: { marginTop: 1.5 },
  edu: { marginTop: 1.5 },
});

const doc = (c) => h(Document, { title: "Julian David Muñoz Rodriguez — CV", author: "Julian David Muñoz Rodriguez" },
  h(Page, { size: "A4", style: s.page },
    h(View, null,
      h(Text, { style: s.name }, "Julian David Muñoz Rodriguez"),
      h(Text, { style: s.headline }, c.headline),
      h(Text, { style: s.contact }, contact + "\n" + c.contact2)),
    h(Text, { style: s.sec }, c.profileT),
    h(Text, null, c.profile),
    h(Text, { style: s.sec }, c.expT),
    ...c.jobs.map((j, ji) => h(View, { key: j.title, style: { marginTop: ji ? 6 : 0 } },
      h(View, { style: s.row }, h(Text, { style: s.jt }, j.title), h(Text, { style: s.meta }, j.meta)),
      ...j.items.map((it, k) => h(View, { key: k, style: s.bl, wrap: false },
        h(Text, { style: s.dot }, "•"),
        h(Text, { style: { flex: 1 } },
          it[0] ? h(Text, { style: s.b }, it[0]) : null, it[1], it[2] ? h(Text, { style: s.i }, it[2]) : null))))),
    h(Text, { style: s.sec }, c.persT),
    ...c.pers.map((p) => h(View, { key: p.title, style: { marginTop: 3 } },
      h(View, { style: { flexDirection: "row", justifyContent: "space-between" } }, h(Text, { style: s.b }, p.title), h(Text, { style: s.meta }, p.meta)),
      h(Text, null, p.text, h(Text, { style: s.i }, p.stack)))),
    h(Text, { style: s.sec }, c.skillsT),
    ...c.skills.map((k) => h(Text, { key: k[0], style: s.sk }, h(Text, { style: s.b }, k[0] + " "), k[1])),
    h(Text, { style: s.sec }, c.eduT),
    ...c.edu.map((e, k) => h(View, { key: k, style: s.bl }, h(Text, { style: s.dot }, "•"), h(Text, { style: { flex: 1 } }, e))),
  ));

const out = process.argv[2] ?? "public";
for (const c of [EN, ES]) await renderToFile(doc(c), `${out}/${c.file}`);
console.log("done");
