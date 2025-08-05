import React from 'react';
import { View, Text, Button, Alert } from 'react-native';
import axios from 'axios';
import { useCart } from '../context/CartContext'; // Update path if needed

const API_BASE_URL = "https://d5f6-2c0f-fe38-2258-734e-8c68-19d7-aa8c-a58f.ngrok-free.app/api";

const PlaceOrderScreen = () => {
    const { cart } = useCart();

    const placeOrderAndPay = async () => {
        try {
            // Calculate total amount
            const totalAmount = cart.reduce((total: number, item: any) => total + item.price, 0);

            const orderData = {
                phoneNumber: "254708374149", // Replace with dynamic phone input later
                amount: totalAmount, // ✅ Add the amount field here
                orderItems: cart.map((item: any) => ({
                    productName: item.name,
                    productImage: item.image,
                    price: item.price
                }))
            };

            // Send order data to backend
            const API_BASE_URL = "https://d5f6-2c0f-fe38-2258-734e-8c68-19d7-aa8c-a58f.ngrok-free.app/api";
            const orderResponse = await axios.post(`${API_BASE_URL}/orders/place-order`, orderData);
            console.log("Order created:", orderResponse.data);

            const stkData = {
                phoneNumber: orderData.phoneNumber,
                amount: totalAmount
            };

            // Send M-Pesa STK Push
            const paymentResponse = await axios.post(`${API_BASE_URL}/mpesa/stkpush`, stkData);
            console.log("Payment initiated:", paymentResponse.data);

            Alert.alert("Success", "M-Pesa STK Push Sent ✅");

        } catch (error) {
            console.error("Order or payment error:", error);
            Alert.alert("Error", "Something went wrong. Please try again.");
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 20, marginBottom: 10 }}>Review Order</Text>
            {cart.map((item: any, index: number) => (
                <View key={index} style={{ marginBottom: 10 }}>
                    <Text>{item.name} - KES {item.price}</Text>
                </View>
            ))}
            <Button title="Place Order & Pay with M-Pesa" onPress={placeOrderAndPay} />
        </View>
    );
};

export default PlaceOrderScreen;
