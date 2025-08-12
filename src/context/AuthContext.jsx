import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { authAPI } from '../services/api';
import { storage } from '../utils/helpers';
import { STORAGE_KEYS, SUCCESS_MESSAGES, ERROR_MESSAGES } from '../utils/constants';
import { mockUser } from '../utils/mockData';

// Initial state
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: true,
  error: null,
};

// Action types
const AUTH_ACTIONS = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  REGISTER_START: 'REGISTER_START',
  REGISTER_SUCCESS: 'REGISTER_SUCCESS',
  REGISTER_FAILURE: 'REGISTER_FAILURE',
  LOGOUT: 'LOGOUT',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_LOADING: 'SET_LOADING',
  UPDATE_USER: 'UPDATE_USER',
};

// Reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_START:
    case AUTH_ACTIONS.REGISTER_START:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case AUTH_ACTIONS.LOGIN_SUCCESS:
    case AUTH_ACTIONS.REGISTER_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        loading: false,
        error: null,
      };

    case AUTH_ACTIONS.LOGIN_FAILURE:
    case AUTH_ACTIONS.REGISTER_FAILURE:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: action.payload,
      };

    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      };

    case AUTH_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case AUTH_ACTIONS.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };

    default:
      return state;
  }
};

// Create context
const AuthContext = createContext();

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const token = storage.get(STORAGE_KEYS.token);
        const user = storage.get(STORAGE_KEYS.user);

        if (token && user) {
          dispatch({
            type: AUTH_ACTIONS.LOGIN_SUCCESS,
            payload: { user, token },
          });
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
      } finally {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
      }
    };

    initializeAuth();
  }, []);

  // Login function with API integration
  const login = async (credentials) => {
    dispatch({ type: AUTH_ACTIONS.LOGIN_START });

    try {
      // Try API login first
      const response = await authAPI.login(credentials);

      if (response.success && response.user) {
        // Store in localStorage
        storage.set(STORAGE_KEYS.token, response.token);
        storage.set(STORAGE_KEYS.user, response.user);

        dispatch({
          type: AUTH_ACTIONS.LOGIN_SUCCESS,
          payload: { user: response.user, token: response.token },
        });

        return { success: true, message: SUCCESS_MESSAGES.login };
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error) {
      // Fallback to demo user if API is not available
      if (credentials.email === 'demo@example.com' && credentials.password === 'password123') {
        const token = 'mock-jwt-token-' + Date.now();
        const user = { ...mockUser, email: credentials.email };

        // Store in localStorage
        storage.set(STORAGE_KEYS.token, token);
        storage.set(STORAGE_KEYS.user, user);

        dispatch({
          type: AUTH_ACTIONS.LOGIN_SUCCESS,
          payload: { user, token },
        });

        return { success: true, message: SUCCESS_MESSAGES.login };
      }

      const errorMessage = error.message || ERROR_MESSAGES.serverError;
      dispatch({
        type: AUTH_ACTIONS.LOGIN_FAILURE,
        payload: errorMessage,
      });
      return { success: false, message: errorMessage };
    }
  };

  // Mock register function (replace with real API call)
  const register = async (userData) => {
    dispatch({ type: AUTH_ACTIONS.REGISTER_START });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const token = 'mock-jwt-token-' + Date.now();
      const user = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        avatar: null,
        phone: userData.phone || '',
        address: {},
        preferences: {
          currency: 'USD',
          language: 'en',
          notifications: {
            email: true,
            push: true,
            sms: false,
          },
        },
        orders: [],
        wishlist: [],
      };

      // Store in localStorage
      storage.set(STORAGE_KEYS.token, token);
      storage.set(STORAGE_KEYS.user, user);

      dispatch({
        type: AUTH_ACTIONS.REGISTER_SUCCESS,
        payload: { user, token },
      });

      return { success: true, message: SUCCESS_MESSAGES.register };
    } catch (error) {
      const errorMessage = error.message || ERROR_MESSAGES.serverError;
      dispatch({
        type: AUTH_ACTIONS.REGISTER_FAILURE,
        payload: errorMessage,
      });
      return { success: false, message: errorMessage };
    }
  };

  // Logout function
  const logout = () => {
    // Clear localStorage
    storage.remove(STORAGE_KEYS.token);
    storage.remove(STORAGE_KEYS.user);
    storage.remove(STORAGE_KEYS.cart);

    dispatch({ type: AUTH_ACTIONS.LOGOUT });
    return { success: true, message: SUCCESS_MESSAGES.logout };
  };

  // Update user profile
  const updateUser = (userData) => {
    const updatedUser = { ...state.user, ...userData };
    storage.set(STORAGE_KEYS.user, updatedUser);
    dispatch({
      type: AUTH_ACTIONS.UPDATE_USER,
      payload: userData,
    });
    return { success: true, message: SUCCESS_MESSAGES.profileUpdated };
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    updateUser,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
