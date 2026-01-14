import { useProductsContext } from "@/context/useProductsContext";
import { useRouter } from "expo-router";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { Icons } from '../../styles/Icons';
import { Search } from './search';


export const ListProducts = () => {
  const router = useRouter();

  const { filteredProducts } = useProductsContext()

  return (
    <View className="flex-1 bg-gray-100 px-4 pt-4">

      {/* Componente de buscar */}
      <Search />

      {/* Componente para listar los producstos */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={() => (
          <View className="mt-20 items-center justify-center">
            <Icons.Search size={48} color="gray" />
            <Text className="mt-4 text-center text-lg text-gray-500">
              No encontramos productos que coincidan con tu búsqueda
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View className="mb-4 rounded-2xl bg-white p-4 shadow-sm">
            {/* Imagen */}
            <Image
              source={{ uri: item.image }}
              className="h-48 w-full rounded-xl bg-gray-50"
              resizeMode="contain"
            />

            {/* Info */}
            <View className="mt-3 gap-1">
              <Text
                className="text-lg font-semibold text-gray-900"
                numberOfLines={2}
              >
                {item.title}
              </Text>

              <Text className="text-xl font-bold text-blue-600">
                ${item.price}
              </Text>

              <Text
                className="text-lg text-gray-500"
                numberOfLines={2}
              >
                {item.description}
              </Text>
            </View>

            {/* Botón */}
            <Pressable
              className="mt-4 rounded-xl bg-gray-800 py-3"
              onPress={() => router.push({
                pathname: "/(main)/product/[id]",
                params: { id: item.id.toString() },
              })}
            >
              <Text className="text-center font-semibold text-white">
                Ver detalle
                <Icons.SquareArrowOutUpRight size={16} color="white" className="pr-10" />
              </Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
};
