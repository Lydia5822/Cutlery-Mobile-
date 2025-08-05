import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    category: string;
}

export default function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetch('http://192.168.4.178:8080/api/products') // Make sure your backend is running
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching products:', error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#007BFF" />
                <Text>Loading Products...</Text>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            {products.map((product) => (
                <TouchableOpacity
                    key={product.id}
                    style={styles.card}
                    onPress={() =>
                        router.push({
                            pathname: '/productDetails/[id]',
                            params: { id: product.id.toString() },
                        })
                    }
                >
                    <Image source={{ uri: product.imageUrl }} style={styles.image} />
                    <ThemedText style={styles.name}>{product.name}</ThemedText>
                    <ThemedText style={styles.price}>Ksh {product.price}</ThemedText>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    card: {
        width: 160,
        backgroundColor: '#fff',
        borderRadius: 10,
        margin: 10,
        padding: 10,
        alignItems: 'center',
        elevation: 3,
    },
    image: {
        width: 120,
        height: 120,
        borderRadius: 8,
        marginBottom: 10,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
    },
    price: {
        fontSize: 14,
        color: '#007BFF',
        marginTop: 5,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
