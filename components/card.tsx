import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
    id: number,
    sumbergambar: string,
    judul: string,
    keterangan: string,
}

const placeholderimage = require('@/assets/images/08.jpg');

export default function Card({ id, sumbergambar, judul, keterangan }: Props) {
    const imagesource = sumbergambar ? { uri: sumbergambar } : placeholderimage;
    return (
        <Pressable onPress={() =>
            router.push({
                pathname: "./details/[id]",
                params: { id: id }
            })
        }>
            <View style={styles.panel}>
                <Image style={styles.image} source={imagesource}></Image>
                <View>
                    <Text style={styles.textwhite}>{judul}</Text>
                    <Text style={styles.textwhitekecil}>{keterangan}</Text>
                </View>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    panel: {
        backgroundColor: '#25292e',
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    textwhite: {
        fontSize: 20,
        color: '#fff',
    },
    textwhitekecil: {
        fontSize: 12,
        color: '#fff',
    },
    image: {
        width: 80,
        height: 60,
        marginEnd: 24,
    },
})