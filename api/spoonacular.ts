import { Recipe } from "../types/Recipe";

const API_KEY = "-"; // Replace with API key
const BASE_URL = "https://api.spoonacular.com";

export async function searchRecipesByIngredients(ingredients: string[]): Promise<Recipe[]> {
    const ingredientsParam = encodeURIComponent(ingredients.join(','));
    const url = `${BASE_URL}/recipes/findByIngredients?ingredients=${ingredientsParam}&apiKey=${API_KEY}`;

    const response = await fetch(url);
    if (!response.ok) {
        const text = await response.text().catch(() => '');
        throw new Error(`Spoonacular API error ${response.status} ${response.statusText}: ${text}`);
    }

    const data = await response.json();

    // Map API response to Recipe type
    return (data as any[]).map(item => ({
        id: Number(item.id),
        title: String(item.title),
        image: item.image ?? '',
        usedIngredientCount: Number(item.usedIngredientCount ?? 0),
        missedIngredientCount: Number(item.missedIngredientCount ?? 0),
        readyInMinutes: item.readyInMinutes ? Number(item.readyInMinutes) : undefined,
    }));
}

//process.env.SPOONACULAR_API_KEY ??