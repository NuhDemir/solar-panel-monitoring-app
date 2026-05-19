/**
 * Eco-Impact Gamification Data
 * Constants and text for environmental impact visualization
 */

export const ECO_CONSTANTS = {
  CO2_PER_KWH: 0.4, // kg CO2 per kWh
  CO2_PER_TREE: 20, // kg CO2 absorption per tree
  
  // Estimation constants (since we only have voltage)
  ESTIMATED_AMPS: 5, // Assumed average current (A)
};

export const ECO_MESSAGES = {
  ZERO: {
    title: "Yolun Başındasın 🌱",
    description: "Henüz üretim başlamadı. Güneş doğduğunda doğaya katkın başlayacak.",
    icon: "Seedling"
  },
  LOW: {
    title: "Doğa Dostu 🌿",
    description: "Bugün karbon ayak izini azalttın. Küçük adımlar büyük değişimler yaratır.",
    icon: "Plant"
  },
  MEDIUM: {
    title: "Gezegen Koruyucusu 🌳",
    description: "Harika! Bugün bir ağacın bir haftada temizlediği kadar havayı temizledin.",
    icon: "Tree"
  },
  HIGH: {
    title: "Eco Hero 🌍",
    description: "Muazzam! Bugün doğaya ciddi bir katkı sağladın. Bir orman oluşturmaya az kaldı!",
    icon: "GlobeHemisphereWest"
  }
};
