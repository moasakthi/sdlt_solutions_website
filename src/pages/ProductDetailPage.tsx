import { useParams } from "react-router-dom";
import { OfferingDetail } from "../components/sections/OfferingDetail";
import { CTA } from "../components/ui/CTA";
import { getProductBySlug, products } from "../data/products";
import { usePageTitle } from "../hooks/usePageTitle";
import NotFoundPage from "./NotFoundPage";

/** Product detail page resolved from the route slug. */
export default function ProductDetailPage() {
  const { slug = "" } = useParams();
  const product = getProductBySlug(slug);

  usePageTitle(product?.name ?? "Page not found");

  if (!product) {
    return <NotFoundPage />;
  }

  const related = products
    .filter((item) => item.slug !== product.slug)
    .map((item) => ({ label: item.name, to: `/products/${item.slug}` }));

  return (
    <>
      <OfferingDetail
        eyebrow={product.eyebrow}
        title={product.name}
        description={product.description}
        problem={product.problem}
        approach={product.approach}
        primaryCta={{ label: "Discuss this product", to: "/contact" }}
        secondaryCta={{ label: "All products", to: "/products" }}
        listTitle="Capabilities"
        items={product.capabilities}
        outcomesTitle="What changes"
        outcomes={product.outcomes}
        relatedTitle="Related products"
        related={related}
      />
      <CTA
        title={`See ${product.name} against your use case.`}
        description="Send a short note and we will follow up with next steps."
        primaryLabel="Contact SDLT"
        primaryTo="/contact"
      />
    </>
  );
}
