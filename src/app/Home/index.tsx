import { Button } from "@/components/Button";
import { Filter } from "@/components/Filter";
import { Input } from "@/components/Input";
import { Item } from "@/components/Item";
import { itemsStorage } from "@/storage/itemsStorage";
import { FilterStatus } from "@/types/FilterStatus";
import { ItemStorage } from "@/types/Item";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { styles } from "./styles";

const FILTER_STATUS: FilterStatus[] = [FilterStatus.PEDING, FilterStatus.DONE];

export function Home() {
  const [filter, setFilter] = useState<FilterStatus>(FilterStatus.PEDING);
  const [description, setDescription] = useState<string>("");
  const [items, setItems] = useState<ItemStorage[]>([]);

  async function handleAddItem() {
    if (!description.trim()) {
      Alert.alert("Adicionar item", "Descrição é obrigatória");
      return;
    }

    const newItem = {
      id: Math.random().toString(36).substring(2),
      description,
      status: FilterStatus.PEDING,
    };

    const newItems = await itemsStorage.addItem(newItem);
    setItems(newItems);
    setDescription("");
  }

  // function handleRemoveItem(item: Item) {
  //   setItems(items.filter((i) => i.id !== item.id));
  // }

  async function getItemsByStatus(status: FilterStatus) {
    try {
      const items = await itemsStorage.getByStatus(status);

      setItems(items);
    } catch (error) {
      Alert.alert("Erro ao buscar itens", "Erro ao buscar itens");
    }
  }

  useEffect(() => {
    getItemsByStatus(filter);
  }, [filter]);

  return (
    <View style={styles.container}>
      <Image source={require("@/assets/logo.png")} style={styles.logo} />

      <View style={styles.form}>
        <Input
          placeholder="O que você deseja comprar?"
          onChangeText={setDescription}
          value={description}
        />
        <Button title="Adicionar" onPress={handleAddItem} />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map((status) => (
            <Filter
              key={status}
              status={status}
              isActive={filter === status}
              onPress={() => setFilter(status)}
            />
          ))}

          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Item
              key={item.id}
              data={item}
              onRemove={() => {}}
              onStatusChange={() => {}}
            />
          )}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => (
            <Text style={styles.emptyList}>Nenhum item aqui</Text>
          )}
        />
      </View>
    </View>
  );
}
