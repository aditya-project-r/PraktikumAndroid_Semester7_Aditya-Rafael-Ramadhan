import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { DeleteProdi } from "../app/api/DeleteProdi";
import { GetProdi } from "../app/api/GetProdi";
import { PesanError } from "../app/api/PesanError";

type Prodi = {
    id: number;
    kode_prodi: string;
    nama_prodi: string;
};

export default function ProdiPage() {
    const [data, setData] = useState<Prodi[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [pesanError, setPesanError] = useState('');

    const ambilData = useCallback(() => {
        GetProdi()
            .then(result => {
                setData(result.data.data)
                setPesanError('')
            })
            .catch(error => setPesanError(PesanError(error)))
            .finally(() => setIsLoading(false))
    }, []);

    // Data diambil setiap kali halaman ini tampil, termasuk setelah kembali dari form
    useFocusEffect(ambilData);

    const handleUbah = (prodi: Prodi) => {
        router.push({
            pathname: '/prodi-form',
            params: { id: prodi.id, kode_prodi: prodi.kode_prodi, nama_prodi: prodi.nama_prodi },
        })
    }

    const handleHapus = (prodi: Prodi) => {
        Alert.alert('Hapus prodi', `Yakin ingin menghapus ${prodi.nama_prodi}?`, [
            { text: 'Batal', style: 'cancel' },
            {
                text: 'Hapus',
                style: 'destructive',
                onPress: () => {
                    DeleteProdi(prodi.id)
                        .then(() => ambilData())
                        .catch(error => Alert.alert('Gagal menghapus', PesanError(error)))
                },
            },
        ])
    }

    if (isLoading) {
        return (
            <View style={styles.tengah}>
                <ActivityIndicator size="large" color="#25292e" />
            </View>
        );
    }

    if (pesanError) {
        return (
            <View style={styles.tengah}>
                <Text>{pesanError}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Pressable style={styles.buttonTambah} onPress={() => router.push('/prodi-form')}>
                <Text style={styles.buttonText}>Tambah Prodi</Text>
            </Pressable>
            <FlatList
                contentContainerStyle={styles.isi}
                data={data}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.panel}>
                        <Text style={styles.nama}>Nama prodi : {item.nama_prodi}</Text>
                        <Text style={styles.kode}>Kode prodi : {item.kode_prodi}</Text>
                        <View style={styles.aksi}>
                            <Pressable style={styles.buttonUbah} onPress={() => handleUbah(item)}>
                                <Text style={styles.buttonText}>Ubah</Text>
                            </Pressable>
                            <Pressable style={styles.buttonHapus} onPress={() => handleHapus(item)}>
                                <Text style={styles.buttonText}>Hapus</Text>
                            </Pressable>
                        </View>
                    </View>
                )}
                ListEmptyComponent={<Text>Belum ada data prodi</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    isi: {
        padding: 16,
    },
    tengah: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    panel: {
        backgroundColor: '#25292e',
        padding: 16,
        borderRadius: 8,
        marginBottom: 16,
    },
    nama: {
        fontSize: 18,
        color: '#fff',
    },
    kode: {
        fontSize: 14,
        color: '#fff',
    },
    aksi: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 12,
    },
    buttonTambah: {
        backgroundColor: '#1e7e34',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
        marginHorizontal: 16,
        marginTop: 16,
    },
    buttonUbah: {
        backgroundColor: '#1f6fb2',
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    buttonHapus: {
        backgroundColor: '#c0392b',
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    buttonText: {
        color: '#fff',
    },
});
