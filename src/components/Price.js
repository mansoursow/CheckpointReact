import React from "react";
import { personne } from "./Product";

const Price = () => {
  return <p>{personne.prix.toLocaleString()} FCFA</p>;
};

export default Price;
