
import { Product, ProductFamily } from './types';

export const PRODUCTS: Product[] = [
  // MOTO BIKE SERIES
  { id: 18, name: "MOTO V1 ROUGE", aura: "VROOM VROOM", specs: { taille: "Disponible en 12/16 pouces" }, price: 99, image: "./images/18.jpeg" },
  { id: 16, name: "MOTO V2 VERT", aura: "VROOM VROOM", specs: { taille: "Disponible en 12/16 pouces" }, price: 99, image: "./images/16.jpeg" },
  { id: 17, name: "MOTO V3 ROUGE", aura: "VROOM VROOM", specs: { taille: "Disponible en 12/16 pouces" }, price: 99, image: "./images/17.jpeg" },
  { id: 15, name: "MOTO V4 ROUGE", aura: "VROOM VROOM", specs: { taille: "Disponible en 16 pouces" }, price: 99, image: "./images/15.jpeg" },

  // JEXICA SERIES
  { id: 4, name: "JEXICA ROUGE", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/4.jpeg" },
  { id: 5, name: "JEXICA ORANGE", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/5.jpeg" },
  { id: 6, name: "JEXICA VERT", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/6.jpeg" },
  { id: 8, name: "JEXICA BLEU", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/8.jpeg" },

  // POWER BIKE SERIES
  { id: 7, name: "POWER BIKE ROSE", aura: "Puissante", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/7.jpeg" },
  { id: 9, name: "POWER BIKE ROUGE", aura: "Puissante", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/9.jpeg" },
  { id: 10, name: "POWER BIKE BLEU", aura: "Puissante", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/10.jpeg" },
  { id: 11, name: "POWER BIKE JAUNE", aura: "Puissante", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/11.jpeg" },
  { id: 12, name: "POWER BIKE ORANGE", aura: "Puissante", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/12.jpeg" },

  // TY BIKE SERIES
  { id: 1, name: "TY BIKE ROUGE", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/1.jpeg" },
  { id: 2, name: "TY BIKE BLEU", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/2.jpeg" },
  { id: 3, name: "TY BIKE ROSE", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/3.jpeg" },

  // FROZEN SERIES
  { id: 14, name: "FROZEN ROSE", aura: "Le rythme de l'aventure", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/14.jpeg" },
  { id: 13, name: "Frozen V2 ROSE", aura: "Élégance féerique.", specs: { taille: "Disponible en 12/16 pouces" }, price: 99, image: "./images/13.jpeg" },
];

export const PRODUCT_FAMILIES: ProductFamily[] = [
  { 
    id: "moto-bike", 
    name: "MOTO BIKE", 
    description: "Collection dynamique pour l'aventure.", 
    defaultProductId: 18, 
    productIds: [18, 16, 17, 15] 
  },
  { 
    id: "jexica", 
    name: "JEXICA", 
    description: "Vélos sportifs aux couleurs vives.", 
    defaultProductId: 4, 
    productIds: [4, 5, 6, 8] 
  },
  { 
    id: "power-bike", 
    name: "POWER BIKE", 
    description: "Style et performance réunis.", 
    defaultProductId: 7, 
    productIds: [7, 9, 10, 11, 12] 
  },
  { 
    id: "ty-bike", 
    name: "TY BIKE", 
    description: "Légers et maniables pour débuter.", 
    defaultProductId: 1, 
    productIds: [1, 2, 3] 
  },
  { 
    id: "frozen", 
    name: "FROZEN", 
    description: "L'univers enchanté pour les petits.", 
    defaultProductId: 14, 
    productIds: [14, 13] 
  }
];

export const ACCESS_CODE = "lmcycle";
