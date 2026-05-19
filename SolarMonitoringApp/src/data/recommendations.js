/**
 * Smart Consumption Recommendations Data
 * Maps voltage/efficiency levels to household appliance advice
 */

export const CONSUMPTION_RECOMMENDATIONS = {
  // High Efficiency (> 80% or high voltage)
  HIGH: {
    title: "Maksimum Verim Zamanı! ",
    description: "Şu an enerji üretimi zirvede. Ağır cihazları çalıştırmak için harika bir zaman.",
    appliances: [
      { name: "Çamaşır Makinesi", icon: "WashingMachine" },
      { name: "Bulaşık Makinesi", icon: "Dishwasher" },
      { name: "Elektrikli Fırın", icon: "Oven" },
      { name: "Klima", icon: "AirConditioner" }
    ],
    color: "success"
  },
  
  // Medium Efficiency (40% - 80%)
  MEDIUM: {
    title: "Verimli Üretim ⚡",
    description: "Enerji üretimi iyi seviyede. Günlük işlerinizi halledebilirsiniz.",
    appliances: [
      { name: "Elektrik Süpürgesi", icon: "Vacuum" },
      { name: "Ütü", icon: "Iron" },
      { name: "Laptop Şarjı", icon: "Laptop" }
    ],
    color: "warning"
  },
  
  // Low Efficiency (< 40%)
  LOW: {
    title: "Enerji Tasarrufu Modu 🍃",
    description: "Üretim düşük. Sadece gerekli cihazları kullanmanızı öneririz.",
    appliances: [
      { name: "Telefon Şarjı", icon: "Phone" },
      { name: "Aydınlatma", icon: "Lightbulb" },
      { name: "Modem/TV", icon: "Wifi" }
    ],
    color: "neutral"
  }
};
