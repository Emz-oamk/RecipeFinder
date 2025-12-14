export type Recipe = {
    id: number;
    title: string;
    image: string;
    usedIngredientCount: number;
    missedIngredientCount: number;
    readyInMinutes?: number; // optional, could use
    score?: number; // optional, could use
};