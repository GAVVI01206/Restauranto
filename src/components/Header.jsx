
"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cart, total } = useCart();
  const itemsCount = Object.values(cart).reduce((s, e) => s + e.qty, 0);

  return (
    <header className="bg bg-red-400 shadow sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="logo" className="w-10 h-10 object-cover" />
          <Link href="/" className="font-bold text-xl">NipponBites</Link>
        </div>

        <nav className="flex items-center gap-6">
          <Link href="/" className="hover:underline">Inicio</Link>
          <Link href="/login" className="px-3 py-1 border rounded">Iniciar sesión</Link>
          <Link href="/register" className="px-3 py-1 bg-black text-white rounded">Registrarse</Link>

          <div className="ml-4">
            <button className="px-3 py-1 border rounded">
              Carrito ({itemsCount}) - ${total.toFixed(2)}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
