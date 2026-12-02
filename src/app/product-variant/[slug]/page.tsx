import { Header } from "@/components/common/header";
import { db } from "@/db";
import { productTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import Image from "next/image";
import { notFound } from "next/navigation";
import VariantSelector from "./components/variant-selector";
import { formatCentsToBRL } from "@/helpers/money";
import { Button } from "@/components/ui/button";
import ProductList from "@/components/common/product-list";
import Footer from "@/components/common/footer";
import ProductActions from "./components/product-actions";

interface ProductPageProps {
  params: {
    slug: string;
  };
}
const ProductPage = async ({ params }: ProductPageProps) => {
  const { slug } = params;
  const productVariants = await db.query.productVariantTable.findFirst({
    where: { slug },
    with: {
      product: {
        with: {
          variants: true,
        },
      },
    },
  });
  if (!productVariants || !productVariants.product) {
    return notFound();
  }

  const likelyProducts = await db.query.productTable.findMany({
    where: { categoryId: productVariants.product.categoryId },
    with: {
      variants: true,
    },
  });

  return (
    <>
      <Header />
      <div className="relative h-[300px] w-full rounded-3xl">
        <Image
          src={productVariants.imageUrl}
          alt={productVariants.name}
          sizes="100vh"
          width={0}
          height={0}
          className="h-auto w-full object-cover"
        />
        <div className="px-5 pt-5 pb-5">
          <VariantSelector
            selectedVariantSlug={productVariants.slug}
            variants={productVariants.product.variants}
          />
        </div>

        <div className="px-5">
          {/* DESCRIÇÃO */}
          <h2 className="text-lg font-semibold">
            {productVariants.product.name}
          </h2>
          <h3 className="text-muted-foreground text-sm">
            {productVariants.name}
          </h3>
          <h3 className="text-lg font-semibold">
            {formatCentsToBRL(productVariants.priceInCents)}
          </h3>
        </div>
        <ProductActions productVariantId={productVariants.id} />

        <div className="flex flex-col space-y-4 px-5 pt-5">
          <Button className="rounded-full" variant="outline">
            Adiconar a Sacola
          </Button>
          <Button className="rounded-full">Comprar Agora</Button>
        </div>

        <div className="px-5">
          <p className="text-shadow-amber-600">
            {productVariants.product.description}
          </p>
        </div>

        <ProductList title="Talvez você goste" products={likelyProducts} />

        <Footer />
      </div>
    </>
  );
};

export default ProductPage;
