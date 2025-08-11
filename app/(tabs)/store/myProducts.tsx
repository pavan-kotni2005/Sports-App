// pages/MyProducts.tsx
import ProductCard from '@/components/ProductCard';
import { useStore } from '@/store';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';


const MyProducts = () => {
  const addedProducts = useStore((state) => state.addedProducts);
  const removeProduct = useStore((state) => state.removeProduct);

  if (addedProducts.length === 0) {
    return (
      <View className='flex-1 px-4  bg-white'>
        <View className=" flex-row items-center justify-start bg-white">
          <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <Ionicons name='arrow-back' size={20} color={"purple"} />
          </TouchableOpacity>
          <Text className="text-violet-500 font-bold text-center mb-6 text-2xl mx-auto">My Cart</Text>
        </View>
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-500 text-base">No products added yet</Text>
        </View>
      </View>
  )}

  return (
    <View className="flex-1 px-4 pt-4 bg-white">
      <View className="">
        <View className="mt-4 flex-row items-center justify-start bg-white">
          <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <Ionicons name='arrow-back' size={20} color={"purple"} />
          </TouchableOpacity>
          <Text className="text-violet-500 font-bold text-center mb-6 text-2xl mx-auto">My Products</Text>
        </View>
        <FlatList
          data={addedProducts}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => (
            <ProductCard
            key ={item.id}
              product={item}
              showRemoveButton={true}
              onRemove={() => removeProduct(item.id)}
            />
          )}
        />
      </View>
    </View>
  );
};

export default MyProducts;
