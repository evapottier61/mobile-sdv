import { useEffect, useState } from "react";
import { ThemedText } from "./themed-text";

function Clock() {
    const [date, setDate] = useState(new Date());

    // Fonction appelée au montage du composant (apparition à l'écran)
    useEffect(() => {
        const interval = setInterval(() => {
            setDate(new Date())
        }, 1000)

        // Fonction appelé au démontage du composant
        return () => {
             clearInterval(interval)
        }
    }, [])

    return (
        <ThemedText>{date.toLocaleTimeString()}</ThemedText>
    )
}

export default Clock