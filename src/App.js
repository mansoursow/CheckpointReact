import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

// Prénom à afficher
const prenom = "Mansour"; // ou "" si tu veux tester le message "Bonjour, là !"

function App() {
  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <Card style={{ width: "100%" }}>
        <Card.Body>
          <Image />
          <Card.Title><Name /></Card.Title>
          <Card.Text><Description /></Card.Text>
          <Card.Text><Price /></Card.Text>
          <Button variant="primary">Commander</Button>
        </Card.Body>
      </Card>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <h4>Bonjour, {prenom ? prenom : "là"} !</h4>
        {prenom && (
          <img
            src="https://cdn-icons-png.flaticon.com/512/147/147144.png"
            alt="user"
            width="80"
          />
        )}
      </div>
    </div>
  );
}

export default App;
