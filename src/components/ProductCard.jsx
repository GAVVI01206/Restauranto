import Image from "next/image";

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition">
      <Image
        src={product.image}
        alt={product.name}
        width={400}
        height={300}
        className="w-full h-40 object-cover rounded-md"
      />
      <h2 className="text-xl font-semibold mt-3">{product.name}</h2>
      <p className="text-gray-600">${product.price.toLocaleString()}</p>
      <button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
        Añadir al carrito
      </button>
    </div>
  );
}
