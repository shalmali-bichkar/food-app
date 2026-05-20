import { StyleSheet } from "react-native";

export default StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 15,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 150,
  },

  info: {
    padding: 12,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },

  desc: {
    fontSize: 14,
    color: "#777",
    marginVertical: 5,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ff6b6b",
  },

  button: {
    backgroundColor: "#ff6b6b",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});