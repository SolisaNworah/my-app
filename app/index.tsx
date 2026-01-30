import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View, Pressable } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import RadioGroup from "react-native-radio-buttons-group";
import { useSQLiteContext } from "expo-sqlite";

const data = [
  { label: "Food crops", value: "food" },
  { label: "Cereal crops", value: "cereal" },
  { label: "Pulse/legume crops", value: "pulse" },
  { label: "Root & tuber crops", value: "root_tuber" },
  { label: "Oilseed crops", value: "oilseed" },
  { label: "Sugar crops", value: "sugar" },
  { label: "Fiber crops", value: "fiber" },
  { label: "Forage/fodder crops", value: "forage" },
  { label: "Plantation crops", value: "plantation" },
  { label: "Horticultural crops", value: "horticulture" },
];

const radioButtons = [
  { id: "1", label: "Yes", value: "yes" },
  { id: "2", label: "No", value: "no" },
];

const index = () => {
  const [text, setText] = useState("");
  const [value, setValue] = useState(null);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);

  const db = useSQLiteContext();

  const handleSubmit = async () => {
    try {
      if (!text || !value || !selectedId) {
        throw new Error("Please fill all fields");
      }

      const selectedRadio = radioButtons.find(button => button.id === selectedId);
      const fertilizerLabel = selectedRadio ? selectedRadio.label : "";

      await db.runAsync(
        `INSERT INTO farms (farm_name, crop_type, fertilizer_used) VALUES (?, ?, ?);`,
        [text, value, fertilizerLabel]
      );

      Alert.alert("Success", "Data inserted successfully");
      setText("");
      setValue(null);
      setSelectedId(undefined);

    } catch (error) {
      console.error("Error inserting data: ", error);
      Alert.alert("An error occurred while inserting data");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formCard}>
        <Text style={styles.title}>Add New Farm</Text>
        
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Farm Name</Text>
          <TextInput
            onChangeText={setText}
            value={text}
            style={styles.input}
            placeholder="Enter farm name"
            placeholderTextColor="#7A7A7A"
          />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Crop Type</Text>
          <Dropdown
            data={data}
            style={styles.dropdown}
            labelField="label"
            valueField="value"
            placeholder="Select crop type"
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            value={value}
            onChange={(item) => setValue(item.value)}
          />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Fertilizer Used</Text>
          <View style={styles.radioWrapper}>
            <RadioGroup
              radioButtons={radioButtons}
              onPress={setSelectedId}
              selectedId={selectedId}
              layout="row"
            />
          </View>
        </View>
        
        <Pressable
          onPress={handleSubmit}
          style={({ pressed }) => [
            styles.submitButton,
            pressed && styles.submitButtonPressed
          ]}
        >
          <Text style={styles.submitButtonText}>Submit</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F5F5F5", // Light gray background
  },
  formCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#2C2C2C", // Charcoal black
    marginBottom: 24,
    textAlign: "center",
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#3A3A3A", // Dark charcoal
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderColor: "#E0E0E0",
    borderWidth: 1.5,
    borderRadius: 10,
    paddingHorizontal: 16,
    backgroundColor: "#FAFAFA",
    fontSize: 16,
    color: "#2C2C2C", // Charcoal black text
  },
  dropdown: {
    height: 50,
    borderColor: "#E0E0E0",
    borderWidth: 1.5,
    borderRadius: 10,
    paddingHorizontal: 16,
    backgroundColor: "#FAFAFA",
  },
  placeholderStyle: {
    fontSize: 16,
    color: "#7A7A7A",
  },
  selectedTextStyle: {
    fontSize: 16,
    color: "#2C2C2C", // Charcoal black
  },
  radioWrapper: {
    marginTop: 8,
    paddingVertical: 8,
  },
  submitButton: {
    marginTop: 28,
    backgroundColor: "#2C2C2C", // Charcoal black
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButtonPressed: {
    backgroundColor: "#3A3A3A", // Slightly lighter charcoal on press
    transform: [{ scale: 0.98 }],
  },
  submitButtonText: {
    color: "#FFFFFF", // White text
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
