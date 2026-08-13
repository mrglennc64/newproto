"use client";

import React from 'react';
import { useCart } from '@/contexts/CartContext';
import Link from 'next/link';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      
      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 flex max-w-full">
        <div className="relative w-screen max-w-md">
          <div className="flex h-full flex-col bg-white shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold">🛒 Your Cart ({totalItems})</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-500"
              >
                ✕
              </button>
            </div>
            
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">🛒</div>
                  <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
                  <p className="text-gray-500 mb-6">
                    Add some beats, samples, or NFTs to get started!
                  </p>
                  <button
                    onClick={onClose}
                    className="px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(item => (
                    <div key={item.productId} className="flex items-center border-b pb-4">
                      <div className="flex-1">
                        <h4 className="font-medium">{item.title}</h4>
                        <p className="text-sm text-gray-500">{item.artist}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {item.licenseType}
                          </span>
                          <span className="text-sm font-bold">
                            ${item.price.toFixed(2)} {item.currency}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border rounded">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            -
                          </button>
                          <span className="px-3 py-1">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t p-6">
                <div className="flex justify-between mb-4">
                  <span className="font-medium">Subtotal</span>
                  <span className="font-bold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span className="text-sm text-gray-500">Platform fee (5%)</span>
                  <span className="text-sm text-gray-500">
                    ${(totalPrice * 0.05).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between mb-6">
                  <span className="font-bold">Total</span>
                  <span className="font-bold text-lg">
                    ${(totalPrice * 1.05).toFixed(2)}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <Link
                    href="/marketplace/checkout"
                    onClick={onClose}
                    className="block w-full bg-green-600 text-white py-3 rounded-lg font-bold text-center hover:bg-green-700"
                  >
                    Proceed to Checkout
                  </Link>
                  <button
                    onClick={onClose}
                    className="block w-full border border-gray-300 py-3 rounded-lg font-medium text-center hover:bg-gray-50"
                  >
                    Continue Shopping
                  </button>
                </div>
                
                <p className="text-xs text-gray-500 text-center mt-4">
                  💎 Pay with crypto for 0% payment processing fees
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
