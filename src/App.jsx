export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">
        Tailwind funcionando 🚀
      </h1>
      <p className="text-lg text-gray-400 text-center max-w-md">
        Si ves este texto centrado sobre un fondo oscuro, la integración de Tailwind con Vite y React fue exitosa.
      </p>

      <button
        className="mt-6 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 transition rounded-lg font-medium"
      >
        ¡Hola Tailwind!
      </button>
    </div>
  )
}
