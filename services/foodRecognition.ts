// Mock food recognition service
// In a real implementation, this would call LogMeal API or similar service

export interface FoodRecognitionResult {
  dishName: string;
  confidence: number;
  ingredients: string[];
  portionSize?: string;
}

export class FoodRecognitionService {
  private static readonly MOCK_DISHES = [
    {
      name: 'pizza',
      ingredients: ['dough', 'cheese', 'tomato sauce', 'toppings'],
      confidence: 0.95
    },
    {
      name: 'pasta',
      ingredients: ['pasta', 'sauce', 'cheese', 'herbs'],
      confidence: 0.92
    },
    {
      name: 'salad',
      ingredients: ['lettuce', 'vegetables', 'dressing', 'croutons'],
      confidence: 0.88
    },
    {
      name: 'sandwich',
      ingredients: ['bread', 'meat', 'vegetables', 'condiments'],
      confidence: 0.90
    }
  ];

  static async recognizeFood(imageUri: string): Promise<FoodRecognitionResult> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Randomly select a dish for demo purposes
    const randomDish = this.MOCK_DISHES[Math.floor(Math.random() * this.MOCK_DISHES.length)];
    
    return {
      dishName: randomDish.name,
      confidence: randomDish.confidence,
      ingredients: randomDish.ingredients,
      portionSize: 'Medium'
    };
  }

  // Real implementation would look like this:
  /*
  static async recognizeFood(imageUri: string): Promise<FoodRecognitionResult> {
    const formData = new FormData();
    formData.append('image', {
      uri: imageUri,
      type: 'image/jpeg',
      name: 'food.jpg',
    } as any);

    const response = await fetch('https://api.logmeal.es/v2/image/segmentation/complete', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.LOGMEAL_API_KEY}`,
        'Content-Type': 'multipart/form-data',
      },
      body: formData,
    });

    const data = await response.json();
    
    return {
      dishName: data.recognition_results[0].name,
      confidence: data.recognition_results[0].prob,
      ingredients: data.recognition_results[0].ingredients || [],
      portionSize: data.recognition_results[0].portion_size
    };
  }
  */
}

