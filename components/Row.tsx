
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Task } from "../types/Task";

interface TodoRowProps {
    item: Task;
    onPress: () => void;
}

export default function Row({ item, onPress }: TodoRowProps) {
    return (
        <Pressable onPress={onPress}>
            <View style={styles.todoRow}>
                <Text
                    style={[
                        styles.todoText,
                        item.completed === 1 && styles.completed
                    ]}
                >
                    {item.text}
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    todoRow: {
        padding: 12,
        paddingHorizontal: 10,
        marginBottom: 10,
    },
    todoText: {
        color: 'black',
        fontSize: 18,
    },
    completed: {
        textDecorationLine: 'line-through',
        color: 'black',
    },
});
