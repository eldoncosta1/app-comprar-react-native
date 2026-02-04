import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    flex: 1,
  },
  description: {
    flex: 1,
    fontSize: 14,
    fontWeight: 600,
  },
});
