import { View, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';

interface Product {
    id: number;
    name: string;
    price: string;
    image: any;
}

const productsData: Record<string, Product[]> = {
    Spoons: [
        { id: 1, name: "Stylish Silver Spoon", price: "$450", image: require('@/assets/images/spoon1.jpg') },
        { id: 2, name: "Black, Wooden handle Spoon", price: "$420", image: require('@/assets/images/spoon2.jpg') },
        { id: 3, name: "Wooden Cooking Spoon", price: "$465", image: require('@/assets/images/spoon3.jpg') },
        { id: 4, name: "Stylish Plastic cooking Spoon", price: "$350", image: require('@/assets/images/spoon4.jpg') },
        { id: 5, name: "Black, Short Cooking Spoon", price: "$400", image: require('@/assets/images/spoon5.jpg') },
        { id: 6, name: "Short Wooden Cooking Spoon", price: "$495", image: require('@/assets/images/spoon6.jpg') },
        { id: 7, name: "4 set Dinner Spoon", price: "$280", image: require('@/assets/images/spoon7.jpg') },
        { id: 8, name: "Wooden Dinner Spoon", price: "$150", image: require('@/assets/images/spoon8.jpg') },
        { id: 9, name: "20 set Dinner Spoon", price: "$505", image: require('@/assets/images/spoon9.jpg') },
        { id: 10, name: "Dinner Silver Spoon", price: "$400", image: require('@/assets/images/spoon10.jpg') },
        { id: 11, name: "Bamboo Wooden Dinner Spoon", price: "$180", image: require('@/assets/images/spoon11.jpg') },
        { id: 12, name: "Blue Dinner Spoon", price: "$345", image: require('@/assets/images/spoon12.jpg') },
        { id: 13, name: "Lovely Coloured Modern Spoon", price: "$300", image: require('@/assets/images/spoon13.jpg') },
        { id: 14, name: "Dessert Mosaic Spoon", price: "$420", image: require('@/assets/images/spoon14.jpg') },
        { id: 15, name: "Silver Dinner Spoon", price: "$465", image: require('@/assets/images/spoon15.jpg') },
        { id: 16, name: "Emerald Classic Spoon", price: "$450", image: require('@/assets/images/spoon16.jpg') },
        { id: 17, name: "Fading Pink Plastic Spoon", price: "$420", image: require('@/assets/images/spoon17.jpg') },
        { id: 18, name: "Short Plastic Spoon", price: "$465", image: require('@/assets/images/spoon18.jpg') },
        { id: 19, name: "4 set Wooden Spoon", price: "$450", image: require('@/assets/images/spoon19.jpg') },
    ],
    Knives: [
        { id: 20, name: "Stylish Chef's Knife", price: "$110", image: require('@/assets/images/knife1.jpg') },
        { id: 21, name: "Steak Knife", price: "$200", image: require('@/assets/images/knife2.jpg') },
        { id: 22, name: "3 set Sky Blue Knife", price: "$300", image: require('@/assets/images/knife3.jpg') },
        { id: 23, name: "Hard Sharp Knife", price: "$130", image: require('@/assets/images/knife4.jpg') },
        { id: 24, name: "Thin curved Knife", price: "$199", image: require('@/assets/images/knife5.jpg') },
        { id: 25, name: "Sharp 4 set Knife", price: "$300", image: require('@/assets/images/knife6.jpg') },
        { id: 26, name: "Classic 5 set Knife", price: "$400", image: require('@/assets/images/knife7.jpg') },
        { id: 27, name: "Amazing Sharp Knife", price: "$68", image: require('@/assets/images/knife8.jpg') },
        { id: 28, name: "10 Pack Knife", price: "$100", image: require('@/assets/images/knife9.jpg') },
        { id: 29, name: "Turkish Sharp Knife", price: "$210", image: require('@/assets/images/knife10.jpg') },
        { id: 30, name: "Black Classic Knife", price: "$400", image: require('@/assets/images/knife11.jpg') },
        { id: 31, name: "Golden Black Stylish Knife", price: "$167", image: require('@/assets/images/knife12.jpg') },
        { id: 32, name: "Black Silver Knife", price: "$145", image: require('@/assets/images/knife13.jpg') },
        { id: 33, name: "Purple Pirate Knife", price: "$225", image: require('@/assets/images/knife14.jpg') },

    ],
    Forks: [
        { id: 40, name: "Dinner Fork", price: "$400", image: require('@/assets/images/fork1.jpg') },
        { id: 41, name: "Plastic Fork", price: "$90", image: require('@/assets/images/fork2.jpg') },
        { id: 42, name: "Stylish Dinner Fork", price: "$78", image: require('@/assets/images/fork3.jpg') },
        { id: 43, name: "6 set Italian Fork", price: "$300", image: require('@/assets/images/fork4.jpg') },
        { id: 44, name: "Silver Dinner Fork", price: "$150", image: require('@/assets/images/fork5.jpg') },
        { id: 45, name: "16 set Silver-pink Fork", price: "$200", image: require('@/assets/images/fork6.jpg') },
        { id: 46, name: "Classic Black Fork", price: "$195", image: require('@/assets/images/fork7.jpg') },
        { id: 47, name: "British Lovely Fork", price: "$170", image: require('@/assets/images/fork8.jpg') },
        { id: 48, name: "Turquoise Classic Dinner Fork", price: "$160", image: require('@/assets/images/fork9.jpg') },
    ],
};

export default function ProductsScreen() {
    const { category } = useLocalSearchParams();
    const categoryKey = Array.isArray(category) ? category[0] : category;
    const router = useRouter();

    const products: Product[] = productsData[categoryKey as keyof typeof productsData] || [];

    console.log("Category Key:", categoryKey);
    console.log("Products:", productsData);
    console.log("Selected Products:", products);

    return (
        <ScrollView style={styles.scrollContainer}>
            <View style={styles.container}>
                <ThemedText type="title" style={styles.title}>
                    Available {categoryKey}
                </ThemedText>

                <View style={styles.grid}>
                    {products.map((product) => (
                        <TouchableOpacity
                            key={product.id}
                            style={styles.item}
                            onPress={() => router.push(`/productDetails/${product.id}`)}
                        >
                            <Image source={product.image} style={styles.image} />
                            <ThemedText type="subtitle" style={styles.productName}>{product.name}</ThemedText>
                            <ThemedText style={styles.price}>{product.price}</ThemedText>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    productName: { color: 'black', fontWeight: 'bold', fontSize: 16, textAlign: 'center',},
    scrollContainer: { flex: 1, backgroundColor: '#FFF8DC' },
    container: { flex: 1, alignItems: 'center', padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#222', marginBottom: 20 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' },
    item: { width: 160, backgroundColor: '#FFF', padding: 10, margin: 10, borderRadius: 10, alignItems: 'center', elevation: 3 },
    image: { width: 150, height: 120, borderRadius: 10 },
    price: { fontSize: 16, fontWeight: 'bold', color: '#007BFF', marginTop: 5 },
});
