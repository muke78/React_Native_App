import { ProductProvider } from "@/context/ProductProvider";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ProductProvider>
      <Stack>
        <Stack.Screen name="(main)/index" options={{ title: "Venta de productos" }} />
        <Stack.Screen name="(main)/product/[id]" options={{ title: "Detalle del producto" }} />
      </Stack>
    </ProductProvider>
  );
}
