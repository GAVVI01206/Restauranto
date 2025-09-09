export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <h2 className="text-2xl font-bold mb-4">Iniciar sesión</h2>
      <form className="space-y-4">
        <input className="w-full p-2 border rounded" placeholder="Email" />
        <input className="w-full p-2 border rounded" placeholder="Contraseña" type="password" />
        <button className="w-full py-2 bg-black text-white rounded">Entrar</button>
      </form>
    </div>
  );
}
