import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, ScrollView } from 'react-native';

interface OrderItem {
    id: number;
    productName: string;
    price: number;
    productImage: string;
}

const OrderScreen = () => {
    const [orders, setOrders] = useState<OrderItem[]>([]);

    useEffect(() => {
        fetch('http://10.0.2.2:8080/api/orders') // Change to your IP if you're testing on physical phone
            .then(response => response.json())
            .then(data => setOrders(data))
            .catch(error => {
                console.error('Error fetching orders:', error);
            });
    }, []);

    const renderItem = ({ item }: { item: OrderItem }) => (
        <View style={styles.itemContainer}>
            <Image source={{ uri: item.productImage }} style={styles.image} />
            <View style={styles.details}>
                <Text style={styles.name}>{item.productName}</Text>
                <Text style={styles.price}>Ksh {item.price}</Text>
            </View>
        </View>
    );

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.heading}>🧾 Your Order History</Text>
            <FlatList
                data={orders}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
        flexGrow: 1,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    itemContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        backgroundColor: '#f3f3f3',
        borderRadius: 10,
        overflow: 'hidden',
        elevation: 2,
    },
    image: {
        width: 100,
        height: 100,
    },
    details: {
        padding: 10,
        flex: 1,
        justifyContent: 'center',
    },
    name: {
        fontSize: 18,
        fontWeight: '600',
    },
    price: {
        fontSize: 16,
        color: '#888',
    },
});

export default OrderScreen;
