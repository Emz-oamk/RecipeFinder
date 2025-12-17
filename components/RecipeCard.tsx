// import React from 'react';
// import { View, Text, Image, TouchableOpacity } from 'react-native';
// import { Recipe } from '../types/Recipe';
// import { globalStyles } from '../styles/Theme';

// type RecipeCardProps = {
//     recipe: Recipe;
//     onPress?: (id: number) => void;
// };

// export default function RecipeCard({ recipe, onPress }: RecipeCardProps) {
//     return (
//         <TouchableOpacity onPress={() => onPress?.(recipe.id)}>
//             <View style={[globalStyles.card, { flexDirection: 'row' }]}>
//                 {recipe.image ? (
//                     <Image source={{ uri: recipe.image }} style={{ width: 64, height: 64, marginRight: 12, borderRadius: 4 }} />
//                 ) : null}
//                 <View style={{ flex: 1 }}>
//                     <Text style={globalStyles.title}>{recipe.title}</Text>
//                     <Text style={globalStyles.subtitle}>Used: {recipe.usedIngredientCount} • Missing: {recipe.missedIngredientCount}</Text>
//                     <Text style={globalStyles.subtitle}>Score: {recipe.score}</Text>
//                 </View>
//             </View>
//         </TouchableOpacity>
//     );
// }