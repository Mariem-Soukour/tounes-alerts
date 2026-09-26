export const TUNISIA_CENTER = { lat: 34.0, lng: 9.5 };

export const governorates = [
  "Tunis",
  "Ariana",
  "Ben Arous",
  "Manouba",
  "Nabeul",
  "Zaghouan",
  "Bizerte",
  "Jendouba",
  "Beja",
  "Kef",
  "Siliana",
  "Sousse",
  "Monastir",
  "Mahdia",
  "Sfax",
  "Kairouan",
  "Kasserine",
  "Sidi Bouzid",
  "Gafsa",
  "Tozeur",
  "Kebili",
  "Medenine",
  "Tataouine",
  "Gabes",
] as const;

export const reportColors = {
  water_outage: "#2563eb",
  electricity_outage: "#f59e0b",
  flooded_road: "#ef4444",
};

export const emergencyContacts = {
  civ: { name: "Protection Civile", phone: "198" },
  sonede: { name: "SONEDE", phone: "+216 71 000 000" },
  steg: { name: "STEG", phone: "+216 71 000 000" },
};
