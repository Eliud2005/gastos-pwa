// app/~offline/page.js
export default function Offline() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <h1 className="text-2xl font-bold mb-2">Sin conexión</h1>
      <p className="text-gray-600">
        No tienes conexión a internet, pero puedes seguir consultando tus gastos guardados.
      </p>
    </div>
  );
}