export default function Footer() {
  return (
    <footer className="bg bg-red-400 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="font-bold">Atención al cliente</h4>
          <p className="text-sm">Lunes - Domingo: 10:00 - 22:00</p>
          <p className="text-sm">Tel: +57 300 000 0000</p>
        </div>

        <div>
          <h4 className="font-bold">Información</h4>
          <ul className="text-sm">
            <li>Política de privacidad</li>
            <li>Términos y condiciones</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold">Redes</h4>
          <p className="text-sm">Instagram / Facebook / TikTok: @NipponBites</p>
        </div>
      </div>
      <div className="text-center py-4 text-xs text-gray-600">© {new Date().getFullYear()} NipponBites</div>
    </footer>
  );
}
