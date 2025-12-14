import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import IngredientInput from '../components/IngredientInput';
import { searchRecipesByIngredients } from '../api/spoonacular';
import { rankRecipes } from '../utils/recipeUtils';
import { Recipe } from '../types/Recipe';
import { globalStyles } from '../styles/Theme';

export default function HomeScreen({ navigation }: any) {
    const [ingredientText, setIngredientText] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSearch() {
        setLoading(true);

        const ingredients = ingredientText
            .split(',')
            .map(item => item.trim())
            .filter(item => item.length > 0);

        try {
            const recipes: Recipe[] = await searchRecipesByIngredients(ingredients);
            const rankedRecipes = rankRecipes(recipes);
            navigation.navigate('Results', { recipes: rankedRecipes });
        } catch (err: any) {
            console.error('Search error', err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={globalStyles.screen}>
            <Text style={globalStyles.title}>Enter ingredients :</Text>

            <IngredientInput value={ingredientText} onChange={setIngredientText} />

            <Button
                title={loading ? "Searching..." : "Search Recipes"}
                onPress={handleSearch}
                disabled={loading}
            />
        </View>
    );
}