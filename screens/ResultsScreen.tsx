import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { Recipe } from '../types/Recipe';
import { globalStyles } from '../styles/Theme';
 

export default function ResultsScreen({ route, navigation }: any) {
    const { recipes } = route.params as { recipes: Recipe[] };

    return (
        <View style={globalStyles.screen}>
            <FlatList
                data={recipes}
                keyExtractor={(item: Recipe) => item.id.toString()}
                renderItem={({ item }: { item: Recipe }) => (
                    <TouchableOpacity
                        onPress={() =>
                            navigation.navigate("Details", { recipeId: item.id })
                        }
                    >
                        <View style={globalStyles.card}>
                            {item.image ? (
                                            <Image source={{ uri: item.image }} style={{ width: 64, height: 64, marginRight: 12, borderRadius: 4 }} />
                                        ) : null}
                            <Text style={globalStyles.title}>{item.title}</Text>
                            <Text style={globalStyles.subtitle}>Used: {item.usedIngredientCount}</Text>
                            <Text style={globalStyles.subtitle}>Missing: {item.missedIngredientCount}</Text>
                            <Text style={globalStyles.subtitle}>Score: {item.score}</Text>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

