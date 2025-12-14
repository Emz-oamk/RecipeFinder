import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { globalStyles } from '../styles/Theme';

const API_KEY = "412b6b678b544840b661cf4ad11c1a6b"; // Replace with actual API key

export default function RecipeDetailsScreen({ route }: any) {
    const { recipeId } = route.params as { recipeId: number };
    const [recipeDetails, setRecipeDetails] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchRecipeDetails() {
            try {
                const response = await fetch(
                    `https://api.spoonacular.com/recipes/${recipeId}/information?apiKey=${API_KEY}`
                );
                if (!response.ok) throw new Error(`API error ${response.status}`);
                const data = await response.json();
                setRecipeDetails(data);
            } catch (err: any) {
                setError(err.message ?? 'Failed to fetch');
            }
        }

        fetchRecipeDetails();
    }, [recipeId]);

    if (error) return <Text>Error: {error}</Text>;
    if (!recipeDetails) return <Text>Loading...</Text>;

    return (
        <View style={globalStyles.screen}>
            <Text style={globalStyles.title}>{recipeDetails.title}</Text>
            <Text style={globalStyles.subtitle}>Ready in {recipeDetails.readyInMinutes} minutes</Text>
            <Text style={{ marginTop: 12 }}>{recipeDetails.instructions}</Text>
        </View>
    );
}
// process.env.SPOONACULAR_API_KEY ??