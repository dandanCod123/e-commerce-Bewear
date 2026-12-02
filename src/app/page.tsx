import { Button } from "@/components/ui/button";
import AuthenticationPage from "./authentication/page";
import { Header } from "@/components/common/header";
import Image from "next/image";
import { db } from "@/db";
import ProductList from "@/components/common/product-list";
import CategorySelector from "@/components/common/category-selector";
import Footer from "@/components/common/footer";

export default async function Home() {
  const [products, categories] = await Promise.all([
    db.query.productTable.findMany({
      with: {
        variants: true,
        category: true,
      },
    }),
    db.query.categoryTable.findMany(),
  ]);

  const newlyCreatedProducts = await db.query.productTable.findMany({
    orderBy: (productTable, { desc }) => desc(productTable.createdAt),
    limit: 5,
    with: {
      variants: true,
      category: true,
    },
  });
  return (
    <>
      <Header />
      <div className="space-y-6">
        <div className="px-5">
          <Image
            src="/banner-01.png"
            alt="Leve uma vida com estilo"
            height={0}
            width={0}
            sizes="100vm"
            className="h-auto w-full"
          />
        </div>
        <ProductList title={"Mais vendidos"} products={products} />

        <div className="px-5">
          <CategorySelector categories={categories} />
        </div>

        <div className="px-5">
          <Image
            src="/banner-02.png"
            alt="Leve uma vida com estilo"
            height={0}
            width={0}
            sizes="100vm"
            className="h-auto w-full"
          />

          <div className="mt-6">
            <ProductList
              title={"Novos produtos"}
              products={newlyCreatedProducts}
            />
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
