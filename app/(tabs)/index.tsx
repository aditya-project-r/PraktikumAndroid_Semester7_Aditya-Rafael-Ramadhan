import Card from "@/components/card";
import { FlatList, StyleSheet, View } from "react-native";

const datacard = require('@/assets/dataCard.json')

export default function index() {
  return (
    <View style={styles.container}>
      <FlatList
        data={datacard.posts}
        renderItem={({ item, index }) => (
          <Card
            id={item.id}
            sumbergambar={item.sumbergambar}
            judul={item.Judul}
            keterangan={item.keterangan}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
});