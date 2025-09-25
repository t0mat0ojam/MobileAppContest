# 🍽️ MoodBites

A prototype web app that combines food recognition with mood-based recipe suggestions. Take a photo of your food, select your current mood, and get personalized recipe recommendations!

## Features

### ✅ Implemented Features

1. **📸 Image Upload & Camera Capture**
   - Upload images from your device gallery
   - Take photos directly with your camera
   - Image preview with editing capabilities

2. **🔍 Food Recognition**
   - Mock food recognition service (simulates LogMeal API)
   - Recognizes common dishes: pizza, pasta, salad, sandwich
   - Shows confidence score and detected ingredients
   - Manual correction option if recognition is wrong

3. **😊 Mood Selection**
   - Four mood options: Happy 😊, Stressed 😰, Tired 😴, Neutral 😐
   - Clean emoji-based interface
   - Mood affects recipe recommendations

4. **📚 Recipe Generation**
   - Personalized recipes based on recognized dish + mood
   - Different recipe styles for different moods:
     - **Stressed**: Comfort food recipes
     - **Happy**: Fresh, vibrant recipes
     - **Tired**: Simple, quick recipes
     - **Neutral**: Balanced, classic recipes

5. **📖 Recipe Display**
   - Recipe name and mood-based explanation
   - Complete ingredient list
   - Step-by-step cooking instructions
   - Clean, mobile-responsive design

6. **🔄 Error Handling**
   - Manual dish correction if recognition fails
   - "Try again" functionality
   - Start over option

7. **📱 Mobile-Responsive Design**
   - Clean, minimal UI
   - Touch-friendly buttons
   - Optimized for mobile devices

## Tech Stack

- **Frontend**: React Native with Expo (Web compatible)
- **Image Handling**: Expo ImagePicker & Camera
- **Styling**: React Native StyleSheet
- **State Management**: React Hooks (useState)
- **Food Recognition**: Mock service (ready for LogMeal API integration)

## Project Structure

```
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Main MoodBites app
│   │   ├── explore.tsx       # Recipe library
│   │   └── _layout.tsx       # Tab navigation
│   └── _layout.tsx           # Root layout
├── data/
│   └── recipes.ts            # Recipe data & types
├── services/
│   └── foodRecognition.ts    # Food recognition service
└── components/               # Reusable components
```

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm run web
   ```

3. **Open in Browser**
   - The app will open at `http://localhost:8081`
   - Or scan the QR code with Expo Go app

## How to Use

1. **Take/Upload Photo**: Click "Take Photo" or "Upload Image"
2. **Wait for Recognition**: The app will analyze your food (simulated)
3. **Select Mood**: Choose how you're feeling
4. **Get Recipe**: Receive a personalized recipe suggestion
5. **Start Over**: Click "Start Over" to try again

## Recipe Data Structure

The app includes recipes for 4 dish types × 4 moods = 16 total recipes:

- **Pizza**: Margherita variations based on mood
- **Pasta**: Carbonara, Pesto, Aglio e Olio, Marinara
- **Salad**: Quinoa bowl, Rainbow salad, Simple greens, Caesar
- **Sandwich**: Grilled cheese, Mediterranean, Turkey, Club

## API Integration Ready

The `FoodRecognitionService` is structured to easily integrate with real APIs:

```typescript
// Ready for LogMeal API integration
static async recognizeFood(imageUri: string): Promise<FoodRecognitionResult> {
  // Replace mock implementation with real API call
  const response = await fetch('https://api.logmeal.es/v2/image/segmentation/complete', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.LOGMEAL_API_KEY}`,
    },
    body: formData,
  });
  // ... process response
}
```

## Future Enhancements

- [ ] Real food recognition API integration (LogMeal/FoodAI)
- [ ] More dish types and recipes
- [ ] Nutritional information
- [ ] Cooking time estimates
- [ ] Ingredient substitution suggestions
- [ ] User recipe favorites
- [ ] Social sharing features
- [ ] Voice instructions
- [ ] Shopping list generation

## Demo

The app simulates food recognition by randomly selecting from pizza, pasta, salad, or sandwich. In a production version, this would be replaced with real AI-powered food recognition.

## License

This is a prototype project for demonstration purposes.