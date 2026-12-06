export interface Dish { name: string; note: string; veg: boolean; price: number | null; special?: boolean }
export const menuTabs = ["Starters", "Mains", "Desserts", "Beverages"] as const;
export type MenuTab = (typeof menuTabs)[number];

/** SAMPLE MENU. Replace with the kitchen's real dishes and prices, then set isSample to false. */
export const menu: { isSample: boolean; courses: Record<MenuTab, Dish[]> } = {
  isSample: true,
  courses: {
    Starters: [
      { name: "Chicken Ghee Roast", note: "Roasted red chilli, curry leaf, clarified butter", veg: false, price: null, special: true },
      { name: "Paneer Skewers", note: "Charred over coals with green chutney", veg: true, price: null },
      { name: "Gobi Pepper Fry", note: "Crisp cauliflower, cracked black pepper", veg: true, price: null },
      { name: "Egg Pepper Masala", note: "Boiled egg tossed with onion and spice", veg: false, price: null },
    ],
    Mains: [
      { name: "Banana Leaf Meal", note: "Rice, seasonal vegetables, rasam, curd", veg: true, price: null, special: true },
      { name: "Kori Rotti", note: "Crisp rice wafers under chicken curry", veg: false, price: null, special: true },
      { name: "Vegetable Stew & Appam", note: "Gentle coconut milk and whole spice", veg: true, price: null },
      { name: "Neer Dosa", note: "Lace-thin rice crêpes with coconut chutney", veg: true, price: null },
      { name: "Country Chicken Curry", note: "Slow-cooked, served with rice or rotti", veg: false, price: null },
    ],
    Desserts: [
      { name: "Jaggery Payasam", note: "Slow-cooked, finished with cashew", veg: true, price: null },
      { name: "Elaneer Pudding", note: "Tender coconut, set cold", veg: true, price: null },
      { name: "Gadbad", note: "Layered ice cream, fruit and nuts", veg: true, price: null },
    ],
    Beverages: [
      { name: "Filter Coffee", note: "Strong, frothed, in steel", veg: true, price: null },
      { name: "Tender Coconut", note: "Opened to order", veg: true, price: null },
      { name: "Kokum Cooler", note: "Tart, pink and very cold", veg: true, price: null },
      { name: "Spiced Buttermilk", note: "Ginger, curry leaf, green chilli", veg: true, price: null },
    ],
  },
};
