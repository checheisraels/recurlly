import { useLocalSearchParams, Link } from "expo-router";
import { Text, View } from "react-native";

export default function SubscriptionsDetail() {
    const { id } = useLocalSearchParams();
    return (
        <View>
            <Text>Subscriptions Details: {id}</Text>
            <Link href="/">Go Back</Link>
        </View>
    );
}