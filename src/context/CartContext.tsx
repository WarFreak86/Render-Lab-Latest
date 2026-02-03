'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Product, Size, CartItem, CartState } from '@/lib/types';

// Action types
type CartAction =
    | { type: 'ADD_ITEM'; product: Product; size: Size }
    | { type: 'REMOVE_ITEM'; itemId: string }
    | { type: 'UPDATE_QUANTITY'; itemId: string; quantity: number }
    | { type: 'CLEAR_CART' }
    | { type: 'LOAD_CART'; items: CartItem[] };

// Context interface
interface CartContextType extends CartState {
    addItem: (product: Product, size: Size) => void;
    removeItem: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Calculate totals
function calculateTotals(items: CartItem[]): { total: number; itemCount: number } {
    return items.reduce(
        (acc, item) => ({
            total: acc.total + item.product.price * item.quantity,
            itemCount: acc.itemCount + item.quantity,
        }),
        { total: 0, itemCount: 0 }
    );
}

// Reducer
function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case 'ADD_ITEM': {
            const itemId = `${action.product.id}-${action.size.name}`;
            const existingItem = state.items.find(item => item.id === itemId);

            let newItems: CartItem[];
            if (existingItem) {
                newItems = state.items.map(item =>
                    item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                newItems = [
                    ...state.items,
                    { id: itemId, product: action.product, size: action.size, quantity: 1 },
                ];
            }

            return { items: newItems, ...calculateTotals(newItems) };
        }

        case 'REMOVE_ITEM': {
            const newItems = state.items.filter(item => item.id !== action.itemId);
            return { items: newItems, ...calculateTotals(newItems) };
        }

        case 'UPDATE_QUANTITY': {
            if (action.quantity <= 0) {
                const newItems = state.items.filter(item => item.id !== action.itemId);
                return { items: newItems, ...calculateTotals(newItems) };
            }

            const newItems = state.items.map(item =>
                item.id === action.itemId ? { ...item, quantity: action.quantity } : item
            );
            return { items: newItems, ...calculateTotals(newItems) };
        }

        case 'CLEAR_CART':
            return { items: [], total: 0, itemCount: 0 };

        case 'LOAD_CART':
            return { items: action.items, ...calculateTotals(action.items) };

        default:
            return state;
    }
}

// Provider
export function CartProvider({ children }: { children: ReactNode }): React.JSX.Element {
    const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0, itemCount: 0 });

    // Load cart from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('render-lab-cart');
        if (saved) {
            try {
                const items = JSON.parse(saved) as CartItem[];
                dispatch({ type: 'LOAD_CART', items });
            } catch {
                // Invalid data, ignore
            }
        }
    }, []);

    // Save cart to localStorage on change
    useEffect(() => {
        localStorage.setItem('render-lab-cart', JSON.stringify(state.items));
    }, [state.items]);

    const value: CartContextType = {
        ...state,
        addItem: (product, size) => dispatch({ type: 'ADD_ITEM', product, size }),
        removeItem: (itemId) => dispatch({ type: 'REMOVE_ITEM', itemId }),
        updateQuantity: (itemId, quantity) => dispatch({ type: 'UPDATE_QUANTITY', itemId, quantity }),
        clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Hook
export function useCart(): CartContextType {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
