import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { addTodo, removeTodo, toggleDone, pendingTitles } from "./todo";

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Buy the Milk", done: true },
    { id: 2, title: "Assignment the HW", done: true },
    { id: 3, title: "Swap the house", done: false },
    { id: 4, title: "Study Mobile Application Course", done: true },
    { id: 5, title: "Send email to adiviser", done: false },
  ]);

  const [text, setText] = useState("");

  function onToggle(id) {
    setTodos(toggleDone(todos, id));
  }

  function onRemove(id) {
    setTodos(removeTodo(todos, id));
  }

  function onAdd() {
    const title = text.trim();
    if (title === "") return;
    setTodos(addTodo(todos, title));
    setText("");
  }

  const left = pendingTitles(todos).length

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>My Task</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="New to do list"
        />
        <TouchableOpacity style={styles.btn} onPress={onAdd}>
          <Text style={styles.btnText}>Add</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.count}>clear {left} work</Text>

      <ScrollView>
        {todos.map((t) => (
          <TouchableOpacity
            key={t.id}
            style={styles.item}
            onPress={() => onToggle(t.id)}
            onLongPress={() => onRemove(t.id)}
          >
            <Text style={t.done ? styles.done : styles.title}>
              {t.done ? "\u2611" : "\u2610"} {t.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#adddfd",
    paddingTop: 65,
    paddingHorizontal: 20,
    // padding: paddingTop/Bottom/Left/Right paddingVertical(top-bottom)/paddingHorizontal(left-right)
  },
  h1: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#111111",
    borderRadius: 20,
    paddingHorizontal: 12,
    height: 45,
  },
  btn: {
    backgroundColor: "#929292",
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  btnText: {
    color: "#fcf9f9",
    fontWeight: "bold",
  },
  count: {
    color: "#666",
    marginVertical: 12,
  },
  item: {
    paddingVertical: 12,
    borderBottomWidth: 0.2,
    borderBottomColor: "#111111",
  },
  title: {
    fontSize: 18,
  },
  done: {
    fontSize: 18,
    color: "#999",
    textDecorationLine: "line-through",
  },
});