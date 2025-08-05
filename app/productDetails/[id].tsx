import { View, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { useCart } from '../context/CartContext'; // ✅ Corrected relative path

// ✅ Hardcoded product data
const productsData = {
    Spoons: [
        { id: 1, name: "Stylish Silver Spoon", price: 450, imageUrl: "http://192.168.4.178:8080/product-images/spoon.jpg", description: "Elegant silver spoon" },
        { id: 2, name: "Black, Wooden handle Spoon", price: 420, imageUrl: "http://192.168.4.178:8080/product-images/spoon1.jpg", description: "Natural wooden spoon" },
        { id: 3, name: "Wooden Cooking Spoon", price: 465, imageUrl: "http://192.168.4.178:8080/product-images/spoon3.jpg", description: "Sturdy cooking spoon" },
        { id: 4, name: "Stylish Silver Spoon", price: 350, imageUrl: "http://192.168.4.178:8080/product-images/spoon4.jpg", description: "Elegant silver spoon" },
        { id: 5, name: "Black, Wooden handle Spoon", price: 400, imageUrl: "http://192.168.4.178:8080/product-images/spoon5.jpg", description: "Natural wooden spoon" },
        { id: 6, name: "Wooden Cooking Spoon", price: 495, imageUrl: "http://192.168.4.178:8080/product-images/spoon6.jpg", description: "Sturdy cooking spoon" },
        { id: 7, name: "Stylish Silver Spoon", price: 280, imageUrl: "http://192.168.4.178:8080/product-images/spoon7.jpg", description: "Elegant silver spoon" },
        { id: 8, name: "Black, Wooden handle Spoon", price: 150, imageUrl: "http://192.168.4.178:8080/product-images/spoon8.jpg", description: "Natural wooden spoon" },
        { id: 9, name: "Wooden Cooking Spoon", price: 505, imageUrl: "http://192.168.4.178:8080/product-images/spoon9.jpg", description: "Sturdy cooking spoon" },
        { id: 10, name: "Stylish Silver Spoon", price: 400, imageUrl: "http://192.168.4.178:8080/product-images/spoon10.jpg", description: "Elegant silver spoon" },
        { id: 11, name: "Black, Wooden handle Spoon", price: 180, imageUrl: "http://192.168.4.178:8080/product-images/spoon11.jpg", description: "Natural wooden spoon" },
        { id: 12, name: "Wooden Cooking Spoon", price: 345, imageUrl: "http://192.168.4.178:8080/product-images/spoon12.jpg", description: "Sturdy cooking spoon" },
        { id: 13, name: "Stylish Silver Spoon", price: 300, imageUrl: "http://192.168.4.178:8080/product-images/spoon13.jpg", description: "Elegant silver spoon" },
        { id: 14, name: "Black, Wooden handle Spoon", price: 420, imageUrl: "http://192.168.4.178:8080/product-images/spoon14.jpg", description: "Natural wooden spoon" },
        { id: 15, name: "Wooden Cooking Spoon", price: 465, imageUrl: "http://192.168.4.178:8080/product-images/spoon15.jpg", description: "Sturdy cooking spoon" },
        { id: 16, name: "Stylish Silver Spoon", price: 450, imageUrl: "http://192.168.4.178:8080/product-images/spoon16.jpg", description: "Elegant silver spoon" },
        { id: 17, name: "Black, Wooden handle Spoon", price: 420, imageUrl: "http://192.168.4.178:8080/product-images/spoon17.jpg", description: "Natural wooden spoon" },
        { id: 18, name: "Wooden Cooking Spoon", price: 465, imageUrl: "http://192.168.4.178:8080/product-images/spoon18.jpg", description: "Sturdy cooking spoon" },
        { id: 19, name: "Wooden Cooking Spoon", price: 450, imageUrl: "http://192.168.4.178:8080/product-images/spoon19.jpg", description: "Sturdy cooking spoon" },

    ],
    Knives: [
        { id: 20, name: "Chef's Knife", price: 110, imageUrl: "http://192.168.4.178:8080/product-images/knife1.jpg", description: "Sharp chef's knife" },
        { id: 21, name: "Steak Knife", price: 200, imageUrl: "http://192.168.4.178:8080/product-images/knife2.jpg", description: "Perfect steak knife" },
        { id: 22, name: "3 set Sky Blue Knife", price: 300, imageUrl: "http://192.168.4.178:8080/product-images/knife3.jpg", description: "Sharp chef's knife" },
        { id: 23, name: "Hard Sharp Knife", price: 130, imageUrl: "http://192.168.4.178:8080/product-images/knife4.jpg", description: "Perfect steak knife" },
        { id: 24, name: "Thin curved Knife", price: 199, imageUrl: "http://192.168.4.178:8080/product-images/knife5.jpg", description: "Sharp chef's knife" },
        { id: 25, name: "Sharp 4 set Knife", price: 300, imageUrl: "http://192.168.4.178:8080/product-images/knife6.jpg", description: "Perfect steak knife" },
        { id: 26, name: "Classic 5 set Knife", price: 400, imageUrl: "http://192.168.4.178:8080/product-images/knife7.jpg", description: "Sharp chef's knife" },
        { id: 27, name: "Amazing Sharp Knife", price: 68, imageUrl: "http://192.168.4.178:8080/product-images/knife8.jpg", description: "Perfect steak knife" },
        { id: 28, name: "10 Pack Knife", price: 100, imageUrl: "http://192.168.4.178:8080/product-images/knife9.jpg", description: "Sharp chef's knife" },
        { id: 29, name: "Turkish Sharp Knife", price: 210, imageUrl: "http://192.168.4.178:8080/product-images/knife10.jpg", description: "Perfect steak knife" },
        { id: 30, name: "Black Classic Knife", price: 400, imageUrl: "http://192.168.4.178:8080/product-images/knife11.jpg", description: "Sharp chef's knife" },
        { id: 31, name: "Golden Black Stylish Knife", price: 167, imageUrl: "http://192.168.4.178:8080/product-images/knife12.jpg", description: "Perfect steak knife" },
        { id: 32, name: "Black Silver Knife", price: 145, imageUrl: "http://192.168.4.178:8080/product-images/knife13.jpg", description: "Perfect steak knife" },
        { id: 33, name: "Purple Pirate Knife", price: 225, imageUrl: "http://192.168.4.178:8080/product-images/knife14.jpg", description: "Perfect steak knife" },

    ],
    Forks: [
        { id: 40, name: "Dinner Fork", price: 400, imageUrl: "http://192.168.4.178:8080/product-images/fork1.jpg", description: "Classic dinner fork" },
        { id: 41, name: "Plastic Fork", price: 90, imageUrl: "http://192.168.4.178:8080/product-images/fork2.jpg", description: "Fresh salad fork" },
        { id: 42, name: "Stylish Dinner Fork", price: 78, imageUrl: "http://192.168.4.178:8080/product-images/fork3.jpg", description: "Classic dinner fork" },
        { id: 43, name: "6 set Italian Fork", price: 300, imageUrl: "http://192.168.4.178:8080/product-images/fork4.jpg", description: "Fresh salad fork" },
        { id: 44, name: "Silver Dinner Fork", price: 150, imageUrl: "http://l192.168.4.178:8080/product-images/fork5.jpg", description: "Classic dinner fork" },
        { id: 45, name: "16 set Silver-pink Fork", price: 200, imageUrl: "http://192.168.4.178:8080/product-images/fork6.jpg", description: "Fresh salad fork" },
        { id: 46, name: "Classic Black Fork", price: 195, imageUrl: "http://192.168.4.178:8080/product-images/fork7.jpg", description: "Classic dinner fork" },
        { id: 47, name: "British Lovely Fork", price: 170, imageUrl: "http://192.168.4.178:8080/product-images/fork8.jpg", description: "Fresh salad fork" },
        { id: 48, name: "Turquoise Classic Dinner Fork", price: 160, imageUrl: "http://192.168.4.178:8080/product-images/fork9.jpg", description: "Classic dinner fork" },
    ],
};

export default function ProductDetailsScreen() {
    const { id } = useLocalSearchParams();
    const productId = id ? Number(id) : NaN;
    const { addToCart } = useCart();

    const allProducts = [...productsData.Spoons, ...productsData.Knives, ...productsData.Forks];
    const product = allProducts.find((p) => p.id === productId);

    if (!product) {
        return (
            <View style={styles.container}>
                <ThemedText type="title">Product Not Found</ThemedText>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Image source={{ uri: product.imageUrl }} style={styles.image} />
            <ThemedText type="title" style={styles.productName}>{product.name}</ThemedText>
            <ThemedText>{product.description}</ThemedText>
            <ThemedText style={styles.price}>Ksh {product.price}</ThemedText>

            <TouchableOpacity style={styles.button} onPress={() =>
                addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price.toString(),
                    image: { uri: product.imageUrl }
                })
            }>
                <ThemedText style={styles.buttonText}>Add to Cart</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buyButton} onPress={() => alert("Proceed to Buy")}>
                <ThemedText style={styles.buttonText}>Buy Now</ThemedText>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 20, backgroundColor: '#F8F8F8' },
    image: { width: 200, height: 200, borderRadius: 10, marginBottom: 20 },
    productName: { fontSize: 20, fontWeight: 'bold', color: '#000', textAlign: 'center' },
    price: { fontSize: 18, fontWeight: 'bold', color: '#007BFF', marginTop: 10 },
    button: { backgroundColor: '#007BFF', padding: 10, borderRadius: 5, marginTop: 20 },
    buyButton: { backgroundColor: '#FF4500', padding: 10, borderRadius: 5, marginTop: 10 },
    buttonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});
