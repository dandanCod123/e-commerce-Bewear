import { productTable, productVariantTable } from "@/db/schema";
import { formatCentsToBRL } from "@/helpers/money";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";

interface ProductItemProps {
  product: typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  };
  textContainerClassName?: string;
}

const ProductListItem = ({
  product,
  textContainerClassName,
}: ProductItemProps) => {
  const firstVariant = product.variants[0];
  return (
    <Link
      href={`/product-variant/${firstVariant.slug}`}
      className="flex w-[200px] flex-col gap-2"
    >
      <Image
        src={firstVariant.imageUrl}
        alt={firstVariant.name}
        sizes="100vh"
        width={0}
        height={0}
        className="h-auto w-full rounded-3xl object-cover"
      />
      <div className={cn("flex flex-col gap-1", textContainerClassName)}>
        <p className="truncate text-sm font-medium">{product.name}</p>
        <p className="font-muted-foreground truncate text-xs">
          {product.description}
        </p>
        <p className="truncate text-sm font-semibold">
          {formatCentsToBRL(firstVariant.priceInCents)}
        </p>
      </div>
    </Link>
  );
};

export default ProductListItem;
