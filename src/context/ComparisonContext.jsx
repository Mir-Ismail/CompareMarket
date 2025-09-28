import React, { createContext, useContext, useReducer, useEffect } from 'react';

const ComparisonContext = createContext();

// Comparison reducer for state management
const comparisonReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_COMPARISON':
      // Check if product already exists
      if (state.products.find(p => p._id === action.payload._id)) {
        return state;
      }
      
      // Limit to 4 products for comparison
      if (state.products.length >= 4) {
        return {
          ...state,
          error: 'You can only compare up to 4 products at once'
        };
      }
      
      // Check if products are in same category (if not first product)
      if (state.products.length > 0 && state.products[0].category._id !== action.payload.category._id) {
        return {
          ...state,
          error: 'You can only compare products within the same category'
        };
      }
      
      return {
        ...state,
        products: [...state.products, action.payload],
        error: null
      };

    case 'REMOVE_FROM_COMPARISON':
      return {
        ...state,
        products: state.products.filter(product => product._id !== action.payload),
        error: null
      };

    case 'CLEAR_COMPARISON':
      return {
        ...state,
        products: [],
        error: null
      };

    case 'LOAD_COMPARISON':
      return {
        ...state,
        products: action.payload || [],
        error: null
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };

    default:
      return state;
  }
};

// Initial state
const initialState = {
  products: [],
  error: null
};

export const ComparisonProvider = ({ children }) => {
  const [state, dispatch] = useReducer(comparisonReducer, initialState);

  // Load comparison from localStorage on mount
  useEffect(() => {
    try {
      const savedComparison = localStorage.getItem('marketmatch_comparison');
      if (savedComparison) {
        const products = JSON.parse(savedComparison);
        dispatch({ type: 'LOAD_COMPARISON', payload: products });
      }
    } catch (error) {
      console.error('Error loading comparison from localStorage:', error);
    }
  }, []);

  // Save comparison to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('marketmatch_comparison', JSON.stringify(state.products));
    } catch (error) {
      console.error('Error saving comparison to localStorage:', error);
    }
  }, [state.products]);

  // Comparison actions
  const addToComparison = (product) => {
    dispatch({
      type: 'ADD_TO_COMPARISON',
      payload: product
    });
  };

  const removeFromComparison = (productId) => {
    dispatch({ type: 'REMOVE_FROM_COMPARISON', payload: productId });
  };

  const clearComparison = () => {
    dispatch({ type: 'CLEAR_COMPARISON' });
  };

  const isInComparison = (productId) => {
    return state.products.some(product => product._id === productId);
  };

  const canAddToComparison = (product) => {
    // Can't add if already in comparison
    if (isInComparison(product._id)) {
      return { canAdd: false, reason: 'Product already added to comparison' };
    }
    
    // Can't add if at limit
    if (state.products.length >= 4) {
      return { canAdd: false, reason: 'Maximum 4 products can be compared' };
    }
    
    // Can't add if different category
    if (state.products.length > 0 && state.products[0].category._id !== product.category._id) {
      return { canAdd: false, reason: 'Can only compare products in the same category' };
    }
    
    return { canAdd: true };
  };

  const getComparisonCount = () => {
    return state.products.length;
  };

  const getCurrentCategory = () => {
    return state.products.length > 0 ? state.products[0].category : null;
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    products: state.products,
    error: state.error,
    addToComparison,
    removeFromComparison,
    clearComparison,
    isInComparison,
    canAddToComparison,
    getComparisonCount,
    getCurrentCategory,
    clearError
  };

  return (
    <ComparisonContext.Provider value={value}>
      {children}
    </ComparisonContext.Provider>
  );
};

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
};

export default ComparisonContext;