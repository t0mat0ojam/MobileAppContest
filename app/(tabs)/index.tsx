import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { moods, Recipe, recipes } from '../../data/recipes';
import { FoodRecognitionResult, FoodRecognitionService } from '../../services/foodRecognition';

export default function MoodBitesApp() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [recognizedDish, setRecognizedDish] = useState<string | null>(null);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [recognitionResult, setRecognitionResult] = useState<FoodRecognitionResult | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      // Do not auto-analyze; wait for user to tap Analyze
      setRecognizedDish(null);
      setRecognitionResult(null);
      setRecipe(null);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Camera permission is required to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      // Do not auto-analyze; wait for user to tap Analyze
      setRecognizedDish(null);
      setRecognitionResult(null);
      setRecipe(null);
    }
  };

  const recognizeFood = async () => {
    if (!selectedImage) return;
    
    setIsLoading(true);
    try {
      const result = await FoodRecognitionService.recognizeFood(selectedImage);
      setRecognitionResult(result);
      setRecognizedDish(result.dishName);
      // Auto-generate recipe using selected mood or neutral
      const mood = selectedMood ?? 'neutral';
      if (recipes[result.dishName] && recipes[result.dishName][mood]) {
        setRecipe(recipes[result.dishName][mood]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to recognize food. Please try again.');
      console.error('Food recognition error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMoodSelection = (moodId: string) => {
    setSelectedMood(moodId);
    if (recognizedDish && recipes[recognizedDish] && recipes[recognizedDish][moodId]) {
      setRecipe(recipes[recognizedDish][moodId]);
    }
  };

  const resetApp = () => {
    setSelectedImage(null);
    setSelectedMood(null);
    setRecognizedDish(null);
    setRecipe(null);
    setRecognitionResult(null);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🍽️ MoodBites</Text>
        <Text style={styles.subtitle}>Food recognition meets mood-based recipes</Text>
      </View>

      {!selectedImage ? (
        <View style={styles.uploadSection}>
          <Text style={styles.sectionTitle}>Upload or Take a Photo</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={pickImage}>
              <Text style={styles.buttonText}>📁 Upload Image</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={takePhoto}>
              <Text style={styles.buttonText}>📷 Take Photo</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.contentSection}>
          <View style={styles.imageSection}>
            <Text style={styles.sectionTitle}>Your Food Image</Text>
            <Image source={{ uri: selectedImage }} style={styles.image} />
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.secondaryButton} onPress={resetApp}>
                <Text style={styles.secondaryButtonText}>Change Image</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.analyzeButton]}
                onPress={recognizeFood}
                disabled={isLoading}
              >
                <Text style={styles.buttonText}>{isLoading ? 'Analyzing…' : 'Analyze & Generate'}</Text>
              </TouchableOpacity>
            </View>
            {isLoading && (
              <View style={styles.loadingOverlay}>
                <Text style={styles.loadingText}>🔍 Analyzing food...</Text>
              </View>
            )}
            {recognizedDish && !isLoading && recognitionResult && (
              <View style={styles.recognitionResult}>
                <Text style={styles.recognitionText}>
                  🎯 Recognized: <Text style={styles.dishName}>{recognizedDish}</Text>
                </Text>
                <Text style={styles.confidenceText}>
                  Confidence: {Math.round(recognitionResult.confidence * 100)}%
                </Text>
                {recognitionResult.ingredients.length > 0 && (
                  <Text style={styles.ingredientsText}>
                    Ingredients: {recognitionResult.ingredients.join(', ')}
                  </Text>
                )}
                <TouchableOpacity style={styles.correctButton} onPress={recognizeFood}>
                  <Text style={styles.correctButtonText}>Not right? Try again</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {recognizedDish && !selectedMood && (
            <View style={styles.moodSection}>
              <Text style={styles.sectionTitle}>How are you feeling?</Text>
              <View style={styles.moodGrid}>
                {moods.map((mood) => (
                  <TouchableOpacity
                    key={mood.id}
                    style={styles.moodButton}
                    onPress={() => handleMoodSelection(mood.id)}
                  >
                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                    <Text style={styles.moodLabel}>{mood.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {recipe && (
            <View style={styles.recipeSection}>
              <Text style={styles.sectionTitle}>Your Recipe</Text>
              <View style={styles.recipeCard}>
                <Text style={styles.recipeName}>{recipe.name}</Text>
                <Text style={styles.recipeReason}>{recipe.reason}</Text>
                
                <Text style={styles.ingredientsTitle}>Ingredients:</Text>
                {recipe.ingredients.map((ingredient, index) => (
                  <Text key={index} style={styles.ingredient}>• {ingredient}</Text>
                ))}
                
                <Text style={styles.stepsTitle}>Steps:</Text>
                {recipe.steps.map((step, index) => (
                  <Text key={index} style={styles.step}>{index + 1}. {step}</Text>
                ))}
              </View>
              
              <TouchableOpacity style={styles.resetButton} onPress={resetApp}>
                <Text style={styles.resetButtonText}>Start Over</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}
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
  uploadSection: {
    padding: 20,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  button: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 10,
    minWidth: 120,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  contentSection: {
    padding: 20,
  },
  imageSection: {
    marginBottom: 30,
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 15,
    marginBottom: 15,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  recognitionResult: {
    backgroundColor: '#d4edda',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  recognitionText: {
    fontSize: 16,
    color: '#155724',
    marginBottom: 5,
  },
  dishName: {
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  confidenceText: {
    fontSize: 14,
    color: '#155724',
    marginBottom: 5,
  },
  ingredientsText: {
    fontSize: 14,
    color: '#155724',
    marginBottom: 10,
    fontStyle: 'italic',
  },
  correctButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  correctButtonText: {
    color: '#fff',
    fontSize: 14,
  },
  moodSection: {
    marginBottom: 30,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 15,
  },
  moodButton: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    minWidth: '45%',
    borderWidth: 2,
    borderColor: '#e9ecef',
  },
  moodEmoji: {
    fontSize: 30,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  recipeSection: {
    marginBottom: 30,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 8,
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: '#e9ecef',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
  },
  secondaryButtonText: {
    color: '#2c3e50',
    fontSize: 14,
    fontWeight: '600',
  },
  analyzeButton: {
    backgroundColor: '#28a745',
  },
  recipeCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recipeName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  recipeReason: {
    fontSize: 16,
    color: '#6c757d',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  ingredientsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 10,
  },
  ingredient: {
    fontSize: 16,
    color: '#495057',
    marginBottom: 5,
  },
  stepsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginTop: 20,
    marginBottom: 10,
  },
  step: {
    fontSize: 16,
    color: '#495057',
    marginBottom: 8,
    lineHeight: 24,
  },
  resetButton: {
    backgroundColor: '#6c757d',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});