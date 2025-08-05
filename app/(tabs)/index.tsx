import { View, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
    const router = useRouter();

    return (
        <ScrollView style={styles.scrollContainer}>
            <View style={styles.container}>
                <ThemedText type="title" style={styles.title}>
                    Welcome to Our Cutlery Shop!
                </ThemedText>

                <TouchableOpacity onPress={() => router.push(`/products?category=Spoons`)} style={styles.item}>
                    <Image source={require('@/assets/images/spoons.jpg')} style={styles.image} />
                    <ThemedText type="subtitle">Spoons</ThemedText>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push(`/products?category=Knives`)} style={styles.item}>
                    <Image source={require('@/assets/images/knives.jpg')} style={styles.image} />
                    <ThemedText type="subtitle">Knives</ThemedText>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push(`/products?category=Forks`)} style={styles.item}>
                    <Image source={require('@/assets/images/forks.jpg')} style={styles.image} />
                    <ThemedText type="subtitle">Forks</ThemedText>
                </TouchableOpacity>

            </View>
        </ScrollView>

    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        flex: 1,
        backgroundColor: '#007BFF', // Blue background
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 20,
    },
    item: {
        alignItems: 'center',
        marginBottom: 30, // More spacing
    },
    image: {
        width: 320,  // Larger width
        height: 180, // More rectangular shape
        borderRadius: 10,
    },
});
