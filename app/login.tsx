import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';


export default function LoginScreen() {
    const router = useRouter();
    const params = useLocalSearchParams(); // Capture all URL parameters
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Ensure redirect is a string and not an array
    const redirect = Array.isArray(params.redirect) ? params.redirect[0] : params.redirect;
    const redirectPath = redirect && typeof redirect === 'string' ? redirect : '/products';

    const handleLogin = () => {
        if (!email.trim() || !password.trim()) {
            Alert.alert('Error', 'Please enter both email and password.');
            return;
        }

        Alert.alert('Success', 'Login Successful! 🎉');

        // Ensure redirect is a valid string
        let targetRoute: string = '/products';
        if (typeof redirect === 'string' && redirect.trim() !== '') {
            targetRoute = decodeURIComponent(redirect);
        }

        // Validate allowed routes (prevents invalid redirections)
        const allowedRoutes = ['/products', '/productDetails', '/cart', '/checkout'];
        if (!allowedRoutes.includes(targetRoute)) {
            targetRoute = '/products';
        }

        console.log('Redirecting to:', targetRoute);

        // Add a small delay before redirecting
        setTimeout(() => {
            router.replace(targetRoute as any);
        }, 500);
    };




    return (
        <View style={styles.container}>
            <Text style={styles.title}>Log In</Text>

            <TextInput
                style={styles.input}
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                onChangeText={setEmail}
                value={email}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                onChangeText={setPassword}
                value={password}
            />

            <Button title="Log In" onPress={handleLogin} color="#0056b3" />

            <Text
                style={styles.link}
                onPress={() => router.push(`/signup?redirect=${encodeURIComponent(redirectPath)}`)}
            >
                Don't have an account? Sign Up
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#007BFF',
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 20,
    },
    input: {
        width: 280,
        padding: 12,
        marginBottom: 12,
        borderRadius: 8,
        backgroundColor: '#FFF',
        fontSize: 16,
    },
    link: {
        marginTop: 15,
        color: '#FFF',
        textDecorationLine: 'underline',
        fontSize: 16,
    },
});
