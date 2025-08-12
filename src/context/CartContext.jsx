import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { storage } from '../utils/helpers';
import { STORAGE_KEYS, SUCCESS_MESSAGES } from '../utils/constants';

// Initial state
const initialState = {
  items: [],
  total: 0,
  itemCount: 0,
  loading: false,
};

// Action types
const CART_ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  SET_LOADING: 'SET_LOADING',
  LOAD_CART: 'LOAD_CART',
};

// Helper functions
const calculateTotal = (items) => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

const calculateItemCount = (items) => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

// Reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case CART_ACTIONS.LOAD_CART: {
      const items = action.payload || [];
      return {
        ...state,
        items,
        total: calculateTotal(items),
        itemCount: calculateItemCount(items),
        loading: false,
      };
    }

    case CART_ACTIONS.ADD_ITEM: {
      const { product, quantity = 1, selectedSize, selectedColor } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => 
          item.id === product.id && 
          item.selectedSize === selectedSize && 
          item.selectedColor === selectedColor
      );

      let newItems;
      if (existingItemIndex >= 0) {
        // Update existing item quantity
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item
        const newItem = {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
          selectedSize,
          selectedColor,
          maxStock: product.stock,
        };
        newItems = [...state.items, newItem];
      }

      return {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
        itemCount: calculateItemCount(newItems),
      };
    }

    case CART_ACTIONS.REMOVE_ITEM: {
      const newItems = state.items.filter(item => {
        const { id, selectedSize, selectedColor } = action.payload;
        return !(
          item.id === id && 
          item.selectedSize === selectedSize && 
          item.selectedColor === selectedColor
        );
      });

      return {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
        itemCount: calculateItemCount(newItems),
      };
    }

    case CART_ACTIONS.UPDATE_QUANTITY: {
      const { id, selectedSize, selectedColor, quantity } = action.payload;
      
      if (quantity <= 0) {
        // Remove item if quantity is 0 or less
        return cartReducer(state, {
          type: CART_ACTIONS.REMOVE_ITEM,
          payload: { id, selectedSize, selectedColor }
        });
      }

      const newItems = state.items.map(item =>
        item.id === id && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
          ? { ...item, quantity: Math.min(quantity, item.maxStock) }
          : item
      );

      return {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
        itemCount: calculateItemCount(newItems),
      };
    }

    case CART_ACTIONS.CLEAR_CART:
      return {
        ...state,
        items: [],
        total: 0,
        itemCount: 0,
      };

    case CART_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    default:
      return state;
  }
};

// Create context
const CartContext = createContext();

// Cart provider component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = storage.get(STORAGE_KEYS.cart);
    dispatch({
      type: CART_ACTIONS.LOAD_CART,
      payload: savedCart,
    });
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (state.items.length > 0 || storage.get(STORAGE_KEYS.cart)) {
      storage.set(STORAGE_KEYS.cart, state.items);
    }
  }, [state.items]);

  // Add item to cart
  const addToCart = (product, quantity = 1, options = {}) => {
    dispatch({
      type: CART_ACTIONS.ADD_ITEM,
      payload: {
        product,
        quantity,
        selectedSize: options.selectedSize,
        selectedColor: options.selectedColor,
      },
    });
    return { success: true, message: SUCCESS_MESSAGES.productAdded };
  };

  // Remove item from cart
  const removeFromCart = (id, options = {}) => {
    dispatch({
      type: CART_ACTIONS.REMOVE_ITEM,
      payload: {
        id,
        selectedSize: options.selectedSize,
        selectedColor: options.selectedColor,
      },
    });
    return { success: true, message: SUCCESS_MESSAGES.productRemoved };
  };

  // Update item quantity
  const updateQuantity = (id, quantity, options = {}) => {
    dispatch({
      type: CART_ACTIONS.UPDATE_QUANTITY,
      payload: {
        id,
        quantity,
        selectedSize: options.selectedSize,
        selectedColor: options.selectedColor,
      },
    });
    return { success: true };
  };

  // Clear entire cart
  const clearCart = () => {
    dispatch({ type: CART_ACTIONS.CLEAR_CART });
    storage.remove(STORAGE_KEYS.cart);
    return { success: true };
  };

  // Get item from cart
  const getCartItem = (id, options = {}) => {
    return state.items.find(
      item => 
        item.id === id && 
        item.selectedSize === options.selectedSize && 
        item.selectedColor === options.selectedColor
    );
  };

  // Check if item is in cart
  const isInCart = (id, options = {}) => {
    return !!getCartItem(id, options);
  };

  const value = {
    ...state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartItem,
    isInCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
