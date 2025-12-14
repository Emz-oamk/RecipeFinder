import { Recipe } from '../types/Recipe';

export function calculateRecipeScore(recipe: Recipe): number {
    return recipe.usedIngredientCount * 2 - recipe.missedIngredientCount;
}

export function rankRecipes(recipes: Recipe[]): Recipe[] {
    return recipes
        .map(recipe => ({
            ...recipe,
            score: calculateRecipeScore(recipe),
        }))
        .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}