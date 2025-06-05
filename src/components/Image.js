import React from "react";
import { personne } from "./Product";

const Image = () => {
  return (
    <img
      src={personne.url}
      alt={personne.nom}
      style={{ width: "100%", borderRadius: "8px" }}
    />
  );
};

export default Image;
