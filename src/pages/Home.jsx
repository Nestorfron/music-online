import YouTubePlayer from "../components/youtubePlayer";





export default function Home() {
  const stats = [
    { label: "Preguntas", value: "+1200" },
    { label: "Simulacros", value: "24/7" },
    { label: "Aprobados", value: "+15K" },
  ];

  const features = [
    {
      title: "Preguntas reales",
      description:
        "Practica con preguntas inspiradas en exámenes actuales de conducir en Uruguay.",
      icon: "📘",
    },
    {
      title: "Modo examen",
      description:
        "Simula el examen oficial con tiempo, puntaje y corrección automática.",
      icon: "⏱️",
    },
    {
      title: "Señales de tránsito",
      description:
        "Aprende señales con imágenes, categorías y explicaciones simples.",
      icon: "🚦",
    },
    {
      title: "Tu progreso",
      description:
        "Mira estadísticas, errores frecuentes y porcentaje de avance.",
      icon: "📊",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* HERO */}
       <h1>Music Online</h1>

      <YouTubePlayer videoId="M7lc1UVf-VE" />
    </div>
  );
}
