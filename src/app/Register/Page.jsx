import ProductCard from "../components/ProductCard";
import products from "../data/Products";

export default function HomePage() {
  return (
    <main className="p-6 ">
      <h1 className="  text-3xl font-bold mb-6">🍣 Nuestro Menú</h1>

      {}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}
