import {View, Text} from 'react-native'
import {useLocalSearchParams} from "expo-router";

const SubscriptionsDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    return (
        <View>
            <Text>Subscriptions Details: {id}</Text>
            <link href="/">Go Back</link>

        </View>
    )
}
export default SubscriptionsDetails