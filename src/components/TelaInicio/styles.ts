import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 20,
    marginTop: 70,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#278570ff",
    marginTop: 40,
    
  },
  subtitle: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginVertical: 12,
  },
  primaryButton: {
    backgroundColor: "#278570ff",
    paddingVertical: 12,
    width: "80%",
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  secondaryButton: {
    backgroundColor: "#103b32ff",
    paddingVertical: 12,
    width: "80%",
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  linkButton: {
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  linkText: {
    color: "#278570ff",
    textDecorationLine: "underline",
  },
});
