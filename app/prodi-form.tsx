import { router, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AddProdi } from "../app/api/AddProdi";
import { PesanError } from "../app/api/PesanError";
import { UpdateProdi } from "../app/api/UpdateProdi";

export default function ProdiForm() {
    // Jika ada id berarti mengubah prodi, jika tidak ada berarti menambah prodi
    const params = useLocalSearchParams<{
        id?: string, kode_prodi?: string, nama_prodi?: string
    }>();
    const isUbah = !!params.id;

    const [kodeProdi, setKodeProdi] = useState(params.kode_prodi ?? '');
    const [namaProdi, setNamaProdi] = useState(params.nama_prodi ?? '');
    const [isLoading, setIsLoading] = useState(false);

    const handleSimpan = () => {
        if (!kodeProdi.trim() || !namaProdi.trim()) {
            return Alert.alert('Kosong', 'Isi kode prodi dan nama prodi')
        }
        if (kodeProdi.trim().length > 10) {
            return Alert.alert('Tidak valid', 'Kode prodi maksimal 10 karakter')
        }

        const data = {
            kode_prodi: kodeProdi.trim(),
            nama_prodi: namaProdi.trim(),
        }

        setIsLoading(true)
        const request = isUbah ? UpdateProdi(Number(params.id), data) : AddProdi(data)
        request
            .then(() => router.back())
            .catch(error => Alert.alert('Gagal menyimpan', PesanError(error)))
            .finally(() => setIsLoading(false))
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerTitle: isUbah ? 'Ubah Prodi' : 'Tambah Prodi' }} />
            <Text>Kode Prodi</Text>
            <TextInput
                value={kodeProdi}
                onChangeText={setKodeProdi}
                autoCapitalize="characters"
                maxLength={10}
                placeholder="Maksimal 10 karakter"
                placeholderTextColor="#888"
                style={styles.input}
            />
            <Text>Nama Prodi</Text>
            <TextInput
                value={namaProdi}
                onChangeText={setNamaProdi}
                style={styles.input}
            />
            <Pressable style={styles.button} onPress={handleSimpan}
                disabled={isLoading}>
                <Text style={styles.buttonText}>{isLoading ? 'Menyimpan...' :
                    'Simpan'}</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        color: '#000',
        backgroundColor: '#fff',
        marginBottom: 12,
    },
    button: {
        backgroundColor: '#25292e',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 4,
    },
    buttonText: {
        color: '#fff',
    },
});
