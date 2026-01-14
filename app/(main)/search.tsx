import { useProductsContext } from "@/context/useProductsContext"
import { TextInput } from "react-native"

export const Search = () => {

    const { search, setSearch } = useProductsContext()

    return (
        <TextInput
            placeholder="Busca un producto..."
            className="mb-4 text-lg rounded-2xl bg-white p-4 shadow-xl"
            value={search}
            onChangeText={setSearch}
            autoFocus
        />
    )
}
