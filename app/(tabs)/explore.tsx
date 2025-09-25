import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { moods, recipes } from '../../data/recipes';

export default function RecipeLibrary() {
  const renderRecipeCard = (dishName: string, moodId: string, recipe: any) => {
    const mood = moods.find(m => m.id === moodId);
    
    return (
      <View key={`${dishName}-${moodId}`} style={styles.recipeCard}>
        <View style={styles.recipeHeader}>
          <Text style={styles.dishName}>{dishName.charAt(0).toUpperCase() + dishName.slice(1)}</Text>
          <Text style={styles.moodEmoji}>{mood?.emoji}</Text>
        </View>
        <Text style={styles.recipeName}>{recipe.name}</Text>
        <Text style={styles.recipeReason}>{recipe.reason}</Text>
        <View style={styles.ingredientsPreview}>
          <Text style={styles.ingredientsText}>
            {recipe.ingredients.slice(0, 3).join(', ')}
            {recipe.ingredients.length > 3 && '...'}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📚 Recipe Library</Text>
        <Text style={styles.subtitle}>Browse all available recipes</Text>
      </View>

      <View style={styles.content}>
        {Object.entries(recipes).map(([dishName, dishRecipes]) => (
          <View key={dishName} style={styles.dishSection}>
            <Text style={styles.sectionTitle}>
              {dishName.charAt(0).toUpperCase() + dishName.slice(1)} Recipes
            </Text>
            <View style={styles.recipesGrid}>
              {Object.entries(dishRecipes).map(([moodId, recipe]) =>
                renderRecipeCard(dishName, moodId, recipe)
              )}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  dishSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 15,
  },
  recipesGrid: {
    gap: 15,
  },
  recipeCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recipeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  dishName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  moodEmoji: {
    fontSize: 24,
  },
  recipeName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
  },
  recipeReason: {
    fontSize: 14,
    color: '#6c757d',
    fontStyle: 'italic',
    marginBottom: 12,
  },
  ingredientsPreview: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 8,
  },
  ingredientsText: {
    fontSize: 14,
    color: '#495057',
  },
});