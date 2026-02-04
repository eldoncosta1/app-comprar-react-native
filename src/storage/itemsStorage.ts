import { FilterStatus } from "@/types/FilterStatus";
import { ItemStorage } from "@/types/Item";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ITEMS_STORAGE_KEY = "@comprar:items";

async function getItems(): Promise<ItemStorage[]> {
  try {
    const items = await AsyncStorage.getItem(ITEMS_STORAGE_KEY);
    return items ? JSON.parse(items) : [];
  } catch (error) {
    throw new Error("GET_ITEMS " + error);
  }
}

async function addItem(item: ItemStorage): Promise<ItemStorage[]> {
  const items = await getItems();
  const newItems = [...items, item];
  await save(newItems);
  return newItems;
}

async function removeItem(id: string): Promise<void> {
  const items = await getItems();
  await save(items.filter((item) => item.id !== id));
}

async function getByStatus(status: FilterStatus): Promise<ItemStorage[]> {
  const items = await getItems();
  return items.filter((item) => item.status === status);
}

async function save(items: ItemStorage[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    throw new Error("SAVE_ITEMS " + error);
  }
}

async function clear(): Promise<void> {
  try {
    await AsyncStorage.removeItem(ITEMS_STORAGE_KEY);
  } catch (error) {
    throw new Error("CLEAR_ITEMS " + error);
  }
}

async function toggleStatus(id: string): Promise<void> {
  const items = await getItems();
  const item = items.find((item) => item.id === id);
  if (item) {
    item.status =
      item.status === FilterStatus.PEDING
        ? FilterStatus.DONE
        : FilterStatus.PEDING;
    await save(items);
  }
}

export const itemsStorage = {
  getItems,
  addItem,
  removeItem,
  getByStatus,
  clear,
  toggleStatus,
};
