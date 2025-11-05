import { SafeAreaView } from "react-native-safe-area-context";

import { FlatList, Image, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { offers, images } from "@/constants";
import cn from "clsx";
import CartButton from "@/components/CartButton";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Offers List */}
      <FlatList
        data={offers}
        renderItem={({ item, index }) => {
          const isEven = index % 2 === 0;
          return (
            <Pressable
              className={cn(
                "offer-card",
                isEven ? "flex-row-reverse" : "flex-row"
              )}
              style={{ backgroundColor: item.color }}
            >
              
              <View className="h-full w-1/2">
                <Image
                  source={item.image}
                  className="size-full"
                  resizeMode="contain"
                />
              </View>

              <View
                className={cn(
                  "offer-card_info w-1/2 justify-center",
                  isEven ? "pl-10" : "pr-10"
                )}
              >
                <Text className="text-2xl font-bold text-white-100 leading-tight">
                  {item.title}
                </Text>

                <Image
                  source={images.arrowRight}
                  className="size-10"
                  resizeMode="contain"
                  tintColor="#ffffff"
                />
              </View>
            </Pressable>
          );
        }}
        contentContainerStyle={{ paddingBottom: 110, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}

        ListHeaderComponent={() =>(
          <View className="flex-between flex-row w-full my-5 px-5">
        <View className="flex-start">
          <Text className="small-bold text-primary">DELIVER TO</Text>
          <TouchableOpacity className="flex-center flex-row gap-x-1 mt-0.5">
            <Text className="paragraph-bold text-dark-100">
              Ghana,Accra
            </Text>
            <Image
              source={images.arrowDown}
              className="size-3"
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <CartButton/>
      </View>
        )}
      />

    </SafeAreaView>
  );
}
