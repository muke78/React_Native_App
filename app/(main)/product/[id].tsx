import { useProductsContext } from "@/context/useProductsContext";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { Icons } from '../../../styles/Icons';
import { Loading } from "../loading";

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { loadingDetail, product, fakeStoreListProductsById } = useProductsContext()

  useEffect(() => {
    if (id) {
      fakeStoreListProductsById(Number(id));
    }
  }, [id]);

  if (loadingDetail) return <Loading />;
  if (!product) return <Text>Producto no encontrado</Text>;

  return (
    <View className="flex-1 bg-white p-4">
      <Image
        source={{ uri: product.image }}
        className="h-64 w-full rounded-xl"
        resizeMode="contain"
      />

      <Text className="mt-4 text-3xl font-bold">
        {product.title}
      </Text>

      <Text className="mt-2 text-xl font-semibold text-blue-600">
        ${product.price}
      </Text>

      <Text className="mt-2 text-lg text-gray-600">
        {product.description}
      </Text>

      <Text className="mt-4 text-base text-gray-500 capitalize">
        Categoría: {product.category}
      </Text>

      <Text className="mt-1 text-base text-gray-500">
        <Icons.Star size={16} color="#f1c40f" /> {product.rating.rate} ({product.rating.count} reviews)
      </Text>

      {/* Boton de regresar */}
      <Pressable className="mt-4 rounded-xl bg-gray-800 py-3" onPress={() => router.push({
        pathname: "/(main)"
      })}>
        <Text className="text-center font-semibold text-white">
          Regresar
          <Icons.Undo2 size={16} color="white" className="pr-10" />
        </Text>

      </Pressable>
    </View>
  );
}
