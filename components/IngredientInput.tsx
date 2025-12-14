import { View, Text, TextInput } from 'react-native';
import React from 'react';
import { globalStyles } from '../styles/Theme';

type IngredientInputProps = {
    value: string;
    onChange: (text: string) => void;
};

export default function IngredientInput({ value, onChange }: IngredientInputProps) {
    return (
        <View>
            <Text style={globalStyles.label}>Enter ingredients :</Text>
            <TextInput
                value={value}
                onChangeText={onChange}
                placeholder='beef, potato, onion'
                style={globalStyles.input}
            />
        </View>
    );
}