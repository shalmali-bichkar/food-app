import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 16,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
  },

  loadingText: {
    marginTop: 10,
    color: "#777",
  },
   headerBox: {
    backgroundColor: "#880d0ddc",
    padding: 18,
    // borderRadius: 15,
    marginBottom: 15,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
   },

  logo: {
    width: 32,
    height: 32,
    marginRight: 10,
    resizeMode: "contain",
  },

    appName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    },

    tagline: {
    color: "#fff",
    marginTop: 6,
    fontSize: 13,
    opacity: 0.9,
    },
});