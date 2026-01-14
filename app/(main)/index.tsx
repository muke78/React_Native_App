import { useProductsContext } from "@/context/useProductsContext";
import { ListProducts } from "./list-products";
import { Loading } from "./loading";

export default function Home() {
  const { loadingHome } = useProductsContext();

  if (loadingHome) return <Loading />

  return <ListProducts />;
}
