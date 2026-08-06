import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import CategorySection from "../components/CategorySection";
import RequestList from "../components/requests/RequestList";

import { useProducts } from "../store/ProductContext";
import { useAuth } from "../store/AuthContext";

export default function InventoryPage() {
  const { user } = useAuth();

  const {
    products,
    changePercentage,
    toggleFavorite,
  } = useProducts();

  const favoriteProducts = products.filter(
    (product) => product.favorite
  );

  const otherProducts = products.filter(
    (product) => !product.favorite
  );

  const categories = [
    ...new Set(otherProducts.map((p) => p.category)),
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <Header
        user={user?.name ?? ""}
        inventory={user?.inventory ?? ""}
      />

      <main className="px-6 pb-10">

        {/* Активни заявки */}

        <RequestList />

        {/* Любими */}

        {favoriteProducts.length > 0 && (
          <>
            <h2 className="text-xl font-bold mb-5">
              ⭐ Любими
            </h2>

            <div className="space-y-5 mb-10">
              {favoriteProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onPercentageChange={(id, percentage) =>
                    changePercentage(
                      id,
                      percentage,
                      user?.name ?? ""
                    )
                  }
                  onFavoriteToggle={toggleFavorite}
                  onCartToggle={() => {}}
                />
              ))}
            </div>
          </>
        )}

        {/* Категории */}

        <h2 className="text-xl font-bold mb-5">
          Категории
        </h2>

        {categories.map((category) => (
          <CategorySection
            key={category}
            title={category}
            products={otherProducts.filter(
              (product) =>
                product.category === category
            )}
            onPercentageChange={(id, percentage) =>
              changePercentage(
                id,
                percentage,
                user?.name ?? ""
              )
            }
            onFavoriteToggle={toggleFavorite}
            onCartToggle={() => {}}
          />
        ))}

      </main>
    </div>
  );
}