import { ThemedView } from "@/components/themed-view"
import { Image } from "expo-image"
import { StyleSheet } from "react-native"

function CardContent () {
    return (
        <ThemedView>
            <Image
                source={require('@/assets/images/example.jpeg')}
                style={styles.image}
            />
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    image: {
        width: 'auto',
        height: 400
    }
})



export default CardContent