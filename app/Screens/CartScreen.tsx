import React from "react";
import { View, Text, FlatList, Image, Button, StyleSheet, Alert } from "react-native";
import { useCart } from "../context/CartContext";
import { useRouter } from "expo-router"; // ✅ import router

const CartScreen = () => {
    const { cart, removeFromCart } = useCart();
    const totalPrice = cart.reduce((sum, item) => sum + Number(item.price), 0);
    const router = useRouter(); // ✅ initialize router

    const handleCheckout = async () => {
        console.log("🛒 Sending cart:", cart);
        try {
            const orderData = {
                phoneNumber: "254708374149", // use user input later
                orderItems: cart.map((item) => ({
                    productName: item.name,
                    productImage: item.image.uri || item.image, // handles local or fetched images
                    price: item.price
                }))
            };

            const response = await fetch("http://192.168.4.178:8080/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(orderData),
            });

            console.log("Status code:", response.status);

            if (response.ok) {
                Alert.alert("Success 🎉", "Order placed successfully!", [
                    {
                        text: "OK",
                        onPress: () => {
                            router.push("/order-screen"); // ✅ navigate on success
                        }
                    }
                ]);
            } else {
                const errorText = await response.text();
                console.error("Backend error:", errorText);
                Alert.alert("Failed ❌", "Could not place order");
            }
        } catch (error) {
            console.error("❌ Error sending order:", error);
            Alert.alert("Error", "Something went wrong during checkout.");
        }
    };


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Your Cart</Text>

            {cart.length === 0 ? (
                <Text style={styles.emptyText}>Your cart is empty.</Text>
            ) : (
                <>
                    <FlatList
                        data={cart}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => (
                            <View style={styles.itemContainer}>
                                <Image source={item.image} style={styles.image} />
                                <View style={styles.details}>
                                    <Text style={styles.name}>{item.name}</Text>
                                    <Text style={styles.price}>Price: {item.price}</Text>
                                    <Button title="Remove" color="red" onPress={() => removeFromCart(item.id)} />
                                </View>
                            </View>
                        )}
                    />

                    <View style={styles.totalContainer}>
                        <Text style={styles.totalText}>Total: Ksh {totalPrice}</Text>
                        <Button
                            title="Proceed to Buy"
                            onPress={() => {
                                console.log("🟢 Proceed to Buy clicked!");
                                handleCheckout();
                            }}
                        />
                    </View>
                </>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#fff",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 10,
    },
    emptyText: {
        fontSize: 16,
        textAlign: "center",
        marginTop: 20,
    },
    itemContainer: {
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 10,
    },
    details: {
        flex: 1,
        marginLeft: 10,
    },
    name: {
        fontSize: 18,
        fontWeight: "bold",
    },
    price: {
        fontSize: 16,
        color: "green",
    },
    totalContainer: {
        marginTop: 20,
        padding: 15,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        alignItems: 'center',
    },
    totalText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
});

export default CartScreen;
