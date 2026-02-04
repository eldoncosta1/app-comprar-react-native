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
  Keyboard,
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

    try {
      await itemsStorage.addItem(newItem);
      await getItemsByStatus();
      Alert.alert("Adicionado", `Adicionado ${description}`);
    } catch (error) {
      Alert.alert("Adicionar", "Erro ao adicionar item");
    } finally {
      setDescription("");
      setFilter(FilterStatus.PEDING);
      Keyboard.dismiss();
    }
  }

  async function handleRemoveItem(item: ItemStorage) {
    try {
      await itemsStorage.removeItem(item.id);
      await getItemsByStatus();

      setItems(items.filter((i) => i.id !== item.id));
    } catch (error) {
      Alert.alert("Remover", "Erro ao remover item");
    }
  }

  function handleClear() {
    Alert.alert("Limpar", "Deseja remover todos os itens?", [
      {
        text: "Não",
        style: "cancel",
      },
      {
        text: "Sim",
        style: "destructive",
        onPress: handleClearItems,
      },
    ]);
  }

  async function handleClearItems() {
    try {
      await itemsStorage.clear();
      setItems([]);
      setFilter(FilterStatus.PEDING);
    } catch (error) {
      Alert.alert("Limpar", "Erro ao remover os itens");
    }
  }
  async function getItemsByStatus() {
    try {
      const items = await itemsStorage.getByStatus(filter);

      setItems(items);
    } catch (error) {
      Alert.alert("Erro", "Erro ao buscar itens");
    }
  }

  async function handleToggleStatus(item: ItemStorage) {
    try {
      await itemsStorage.toggleStatus(item.id);
      await getItemsByStatus();
    } catch (error) {
      Alert.alert("Status", "Erro ao alterar status do item");
    }
  }
  useEffect(() => {
    getItemsByStatus();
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

          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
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
              onRemove={() => handleRemoveItem(item)}
              onStatusChange={() => handleToggleStatus(item)}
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
