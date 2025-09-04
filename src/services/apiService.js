import axios from 'axios';

// Mock API endpoint - replace with actual endpoint when available
const BASE_URL = 'https://api.example.com'; // Replace with actual API base URL

// Mock data based on the provided dish structure
const MOCK_DISHES = [
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "description": "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 1,
    "name": "Kadhai Paneer"
  },
  {
    "categoryId": 2,
    "mealType": "MAIN COURSE",
    "type": "NON_VEG",
    "description": "Tender chicken pieces cooked in rich tomato and butter sauce.",
    "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 2,
    "name": "Butter Chicken"
  },
  {
    "categoryId": 3,
    "mealType": "STARTER",
    "type": "VEG",
    "description": "Crispy vegetable fritters served with mint chutney.",
    "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    "category": {
      "id": 2,
      "name": "South Indian",
      "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
      "isRecommendedForMealSuggestion": false
    },
    "dishType": "SNACK",
    "forChefit": false,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 3,
    "name": "Mixed Veg Pakora"
  },
  {
    "categoryId": 4,
    "mealType": "DESSERT",
    "type": "VEG",
    "description": "Traditional Indian sweet made with milk solids and sugar syrup.",
    "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    "category": {
      "id": 3,
      "name": "Desserts",
      "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
      "isRecommendedForMealSuggestion": false
    },
    "dishType": "SWEET",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 4,
    "name": "Gulab Jamun"
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "description": "Creamy dal made with black lentils and kidney beans.",
    "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 5,
    "name": "Dal Makhani"
  }
];

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API Functions
export const apiService = {
  // Fetch all dishes
  getDishes: async () => {
    try {
      // For now, return mock data. Replace with actual API call when endpoint is available
      // const response = await api.get('/dishes');
      // return response.data;
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      return MOCK_DISHES;
    } catch (error) {
      console.error('Error fetching dishes:', error);
      throw new Error('Failed to fetch dishes');
    }
  },

  // Fetch dish by ID
  getDishById: async (id) => {
    try {
      // const response = await api.get(`/dishes/${id}`);
      // return response.data;
      
      await new Promise(resolve => setTimeout(resolve, 500));
      const dish = MOCK_DISHES.find(d => d.id === parseInt(id));
      if (!dish) {
        throw new Error('Dish not found');
      }
      return dish;
    } catch (error) {
      console.error('Error fetching dish:', error);
      throw new Error('Failed to fetch dish details');
    }
  },

  // Search dishes
  searchDishes: async (query) => {
    try {
      // const response = await api.get(`/dishes/search?q=${query}`);
      // return response.data;
      
      await new Promise(resolve => setTimeout(resolve, 800));
      return MOCK_DISHES.filter(dish => 
        dish.name.toLowerCase().includes(query.toLowerCase()) ||
        dish.description.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error('Error searching dishes:', error);
      throw new Error('Failed to search dishes');
    }
  },

  // Filter dishes by category
  getDishesByCategory: async (categoryId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      return MOCK_DISHES.filter(dish => dish.categoryId === categoryId);
    } catch (error) {
      console.error('Error filtering dishes:', error);
      throw new Error('Failed to filter dishes');
    }
  },

  // Get categories
  getCategories: async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Extract unique categories from dishes
      const categoriesMap = new Map();
      MOCK_DISHES.forEach(dish => {
        if (!categoriesMap.has(dish.category.id)) {
          categoriesMap.set(dish.category.id, dish.category);
        }
      });
      
      return Array.from(categoriesMap.values());
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw new Error('Failed to fetch categories');
    }
  }
};

export default apiService;
