/** The stay package exactly as printed on the resort's flyer. */
export const stayPackage = {
  name: "Premium Stay Package",
  price: 2699,
  unit: "per person",
  highlights: ["Comfortable room stay", "Beautiful lake view", "Thrilling adventures", "Swimming pool and rain dance", "Bonfire and evening vibes"],
  meals: [
    { name: "Welcome drink", note: "On arrival" },
    { name: "Breakfast", note: "Included" },
    { name: "Lunch", note: "Veg and non-veg" },
    { name: "Hi-tea and snacks", note: "Included" },
    { name: "Dinner", note: "Veg and non-veg" },
  ],
  perfectFor: ["Families", "Friends and groups", "Couples", "Corporate outings"],
} as const;
