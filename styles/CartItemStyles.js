
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f7fb",
    padding: 16,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 18,
    color: "#222",
  },

  empty: {
    textAlign: "center",
    marginTop: 60,
    fontSize: 17,
    color: "#999",
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  name: {
    fontSize: 17,
    fontWeight: "600",
    color: "#333",
  },

  details: {
    color: "#888",
    marginTop: 5,
    fontSize: 13,
  },

  totalItem: {
    fontSize: 17,
    fontWeight: "700",
    color: "#ff5a5f",
  },

  footer: {
    marginTop: 12,
    borderTopWidth: 1,
    borderColor: "#eee",
    paddingTop: 16,
  },

  total: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
    color: "#222",
  },

  button: {
    backgroundColor: "#ff5a5f",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",

    shadowColor: "#ff5a5f",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  emptyContainer: {
  alignItems: "center",
  marginTop: 80,
},

emptyEmoji: {
  fontSize: 50,
  marginBottom: 10,
},

emptySub: {
  color: "#aaa",
  marginTop: 5,
},

left: {
  flex: 1,
},

priceBox: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#fff0f0",
  paddingHorizontal: 10,
  paddingVertical: 6,
  borderRadius: 8,
},

rupee: {
  fontSize: 12,
  color: "#ff5a5f",
  marginRight: 2,
},

totalLabel: {
  color: "#888",
  fontSize: 13,
},
});