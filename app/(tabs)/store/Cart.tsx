import ProductCard from '@/components/ProductCard';
import { useCartStore } from '@/store';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

const Cart = () => {
  const cartItems = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const router = useRouter();

  if (cartItems.length === 0) {
    return (
      <View className='flex-1 px-4  bg-white'>
        <View className=" flex-row items-center justify-start bg-white">
          <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <Ionicons name='arrow-back' size={20} color={"purple"} />
          </TouchableOpacity>
          <Text className="text-violet-500 font-bold text-center mb-6 text-2xl mx-auto">My Cart</Text>
        </View>
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-500 text-base">Your cart is empty.</Text>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 px-4  bg-white">
      <View className="">
        <View className="mt-4 flex-row items-center justify-start bg-white">
          <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <Ionicons name='arrow-back' size={20} color={"purple"} />
          </TouchableOpacity>
          <Text className="text-violet-500 font-bold text-center mb-6 text-2xl mx-auto">My Cart</Text>
        </View>
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-500 text-base">Your cart is empty.</Text>
        </View>
        <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
      <ProductCard
      product={item}
      showRemoveButton={true}
      onRemove={() => removeFromCart(item.id)}
      />
       )}
       />

      </View>
    </View>
  );
};

export default Cart;
