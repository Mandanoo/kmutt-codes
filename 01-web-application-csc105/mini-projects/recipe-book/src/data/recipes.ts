export type Recipe = {
  id: number;
  title: string;
  category: "breakfast" | "lunch" | "dinner" | "dessert";
  duration: number;
};

export const recipes: Recipe[] = [
  { id: 1, title: "Scrambled Eggs", category: "breakfast", duration: 10 },
  { id: 2, title: "Avocado Toast", category: "breakfast", duration: 6 },
  { id: 3, title: "Kimchi Fried Rice", category: "lunch", duration: 20 },
  { id: 4, title: "Steak & Fries", category: "dinner", duration: 40 },
  { id: 5, title: "Strawberry Matcha Bingsu", category: "dessert", duration: 10 },
];