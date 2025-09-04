import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { apiService } from '../services/apiService';

// Initial state
const initialState = {
  dishes: [],
  categories: [],
  currentDish: null,
  loading: false,
  error: null,
  searchQuery: '',
  selectedCategory: null,
  filteredDishes: [],
};

// Action types
const ActionTypes = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_DISHES: 'SET_DISHES',
  SET_CATEGORIES: 'SET_CATEGORIES',
  SET_CURRENT_DISH: 'SET_CURRENT_DISH',
  SET_SEARCH_QUERY: 'SET_SEARCH_QUERY',
  SET_SELECTED_CATEGORY: 'SET_SELECTED_CATEGORY',
  SET_FILTERED_DISHES: 'SET_FILTERED_DISHES',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    case ActionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case ActionTypes.SET_DISHES:
      return {
        ...state,
        dishes: action.payload,
        filteredDishes: action.payload,
        loading: false,
        error: null,
      };
    case ActionTypes.SET_CATEGORIES:
      return {
        ...state,
        categories: action.payload,
      };
    case ActionTypes.SET_CURRENT_DISH:
      return {
        ...state,
        currentDish: action.payload,
        loading: false,
        error: null,
      };
    case ActionTypes.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload,
      };
    case ActionTypes.SET_SELECTED_CATEGORY:
      return {
        ...state,
        selectedCategory: action.payload,
      };
    case ActionTypes.SET_FILTERED_DISHES:
      return {
        ...state,
        filteredDishes: action.payload,
      };
    case ActionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };
    default:
      return state;
  }
};

// Create context
const AppContext = createContext();

// Provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Actions
  const actions = {
    // Set loading state
    setLoading: (loading) => {
      dispatch({ type: ActionTypes.SET_LOADING, payload: loading });
    },

    // Set error state
    setError: (error) => {
      dispatch({ type: ActionTypes.SET_ERROR, payload: error });
    },

    // Clear error
    clearError: () => {
      dispatch({ type: ActionTypes.CLEAR_ERROR });
    },

    // Fetch all dishes
    fetchDishes: async () => {
      try {
        dispatch({ type: ActionTypes.SET_LOADING, payload: true });
        const dishes = await apiService.getDishes();
        dispatch({ type: ActionTypes.SET_DISHES, payload: dishes });
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
      }
    },

    // Fetch categories
    fetchCategories: async () => {
      try {
        const categories = await apiService.getCategories();
        dispatch({ type: ActionTypes.SET_CATEGORIES, payload: categories });
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
      }
    },

    // Fetch dish by ID
    fetchDishById: async (id) => {
      try {
        dispatch({ type: ActionTypes.SET_LOADING, payload: true });
        const dish = await apiService.getDishById(id);
        dispatch({ type: ActionTypes.SET_CURRENT_DISH, payload: dish });
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
      }
    },

    // Search dishes
    searchDishes: async (query) => {
      try {
        dispatch({ type: ActionTypes.SET_LOADING, payload: true });
        dispatch({ type: ActionTypes.SET_SEARCH_QUERY, payload: query });
        
        if (query.trim() === '') {
          dispatch({ type: ActionTypes.SET_FILTERED_DISHES, payload: state.dishes });
          dispatch({ type: ActionTypes.SET_LOADING, payload: false });
          return;
        }

        const filteredDishes = await apiService.searchDishes(query);
        dispatch({ type: ActionTypes.SET_FILTERED_DISHES, payload: filteredDishes });
        dispatch({ type: ActionTypes.SET_LOADING, payload: false });
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
      }
    },

    // Filter dishes by category
    filterByCategory: async (categoryId) => {
      try {
        dispatch({ type: ActionTypes.SET_LOADING, payload: true });
        dispatch({ type: ActionTypes.SET_SELECTED_CATEGORY, payload: categoryId });
        
        if (!categoryId) {
          dispatch({ type: ActionTypes.SET_FILTERED_DISHES, payload: state.dishes });
          dispatch({ type: ActionTypes.SET_LOADING, payload: false });
          return;
        }

        const filteredDishes = await apiService.getDishesByCategory(categoryId);
        dispatch({ type: ActionTypes.SET_FILTERED_DISHES, payload: filteredDishes });
        dispatch({ type: ActionTypes.SET_LOADING, payload: false });
      } catch (error) {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
      }
    },

    // Reset filters
    resetFilters: () => {
      dispatch({ type: ActionTypes.SET_SEARCH_QUERY, payload: '' });
      dispatch({ type: ActionTypes.SET_SELECTED_CATEGORY, payload: null });
      dispatch({ type: ActionTypes.SET_FILTERED_DISHES, payload: state.dishes });
    },

    // Clear current dish
    clearCurrentDish: () => {
      dispatch({ type: ActionTypes.SET_CURRENT_DISH, payload: null });
    },
  };

  // Initial data load
  useEffect(() => {
    actions.fetchDishes();
    actions.fetchCategories();
  }, []);

  const value = {
    state,
    actions,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Hook to use context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
