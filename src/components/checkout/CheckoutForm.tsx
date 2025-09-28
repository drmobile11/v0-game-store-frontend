import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { CreditCard, SprayCan as PayPal, Bitcoin, Lock, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '../common/Button';
import { useCart } from '../../contexts/CartContext';
import { Address, PaymentMethod } from '../../types';

interface CheckoutFormData {
  email: string;
  billingAddress: Address;
  paymentMethod: PaymentMethod;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  cardName?: string;
}

const steps = [
  { id: 1, title: 'Contact Info', description: 'Email and billing address' },
  { id: 2, title: 'Payment', description: 'Choose payment method' },
  { id: 3, title: 'Review', description: 'Confirm your order' },
];

const validationSchemas = [
  // Step 1: Contact Info
  Yup.object({
    email: Yup.string().email('Invalid email').required('Email is required'),
    billingAddress: Yup.object({
      firstName: Yup.string().required('First name is required'),
      lastName: Yup.string().required('Last name is required'),
      address1: Yup.string().required('Address is required'),
      city: Yup.string().required('City is required'),
      state: Yup.string().required('State is required'),
      zipCode: Yup.string().required('ZIP code is required'),
      country: Yup.string().required('Country is required'),
    }),
  }),
  // Step 2: Payment
  Yup.object({
    paymentMethod: Yup.object({
      type: Yup.string().required('Payment method is required'),
    }),
    cardNumber: Yup.string().when('paymentMethod.type', {
      is: 'card',
      then: (schema) => schema.required('Card number is required'),
    }),
    expiryDate: Yup.string().when('paymentMethod.type', {
      is: 'card',
      then: (schema) => schema.required('Expiry date is required'),
    }),
    cvv: Yup.string().when('paymentMethod.type', {
      is: 'card',
      then: (schema) => schema.required('CVV is required'),
    }),
    cardName: Yup.string().when('paymentMethod.type', {
      is: 'card',
      then: (schema) => schema.required('Cardholder name is required'),
    }),
  }),
  // Step 3: Review (no additional validation)
  Yup.object({}),
];

export const CheckoutForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const { items, total, clearCart } = useCart();

  const initialValues: CheckoutFormData = {
    email: '',
    billingAddress: {
      firstName: '',
      lastName: '',
      email: '',
      address1: '',
      address2: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'US',
    },
    paymentMethod: {
      type: 'card',
    },
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
  };

  const handleSubmit = async (values: CheckoutFormData) => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      return;
    }

    // Final submission
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setOrderComplete(true);
    clearCart();
  };

  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const paymentMethods = [
    { type: 'card', label: 'Credit/Debit Card', icon: CreditCard },
    { type: 'paypal', label: 'PayPal', icon: PayPal },
    { type: 'crypto', label: 'Cryptocurrency', icon: Bitcoin },
  ];

  if (orderComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto text-center py-12"
      >
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-4">Order Complete!</h2>
        <p className="text-slate-300 mb-6">
          Thank you for your purchase. Your game keys will be available in your account shortly.
        </p>
        <Button onClick={() => window.location.href = '/'}>
          Continue Shopping
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                    currentStep >= step.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  {step.id}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${
                    currentStep >= step.id ? 'text-white' : 'text-slate-400'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-slate-500">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-px mx-4 ${
                  currentStep > step.id ? 'bg-purple-600' : 'bg-slate-700'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchemas[currentStep - 1]}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ values, setFieldValue, isValid }) => (
          <Form className="space-y-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Form Steps */}
              <div className="lg:col-span-2">
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50">
                        <h3 className="text-lg font-semibold text-white mb-4">Contact Information</h3>
                        
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                              Email Address
                            </label>
                            <Field
                              name="email"
                              type="email"
                              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              placeholder="your@email.com"
                            />
                            <ErrorMessage name="email" component="div" className="text-red-400 text-sm mt-1" />
                          </div>
                        </div>
                      </div>

                      <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50">
                        <h3 className="text-lg font-semibold text-white mb-4">Billing Address</h3>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                              First Name
                            </label>
                            <Field
                              name="billingAddress.firstName"
                              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                            <ErrorMessage name="billingAddress.firstName" component="div" className="text-red-400 text-sm mt-1" />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                              Last Name
                            </label>
                            <Field
                              name="billingAddress.lastName"
                              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                            <ErrorMessage name="billingAddress.lastName" component="div" className="text-red-400 text-sm mt-1" />
                          </div>
                          
                          <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                              Address
                            </label>
                            <Field
                              name="billingAddress.address1"
                              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                            <ErrorMessage name="billingAddress.address1" component="div" className="text-red-400 text-sm mt-1" />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                              City
                            </label>
                            <Field
                              name="billingAddress.city"
                              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                            <ErrorMessage name="billingAddress.city" component="div" className="text-red-400 text-sm mt-1" />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                              State
                            </label>
                            <Field
                              name="billingAddress.state"
                              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                            <ErrorMessage name="billingAddress.state" component="div" className="text-red-400 text-sm mt-1" />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                              ZIP Code
                            </label>
                            <Field
                              name="billingAddress.zipCode"
                              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                            <ErrorMessage name="billingAddress.zipCode" component="div" className="text-red-400 text-sm mt-1" />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                              Country
                            </label>
                            <Field
                              as="select"
                              name="billingAddress.country"
                              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            >
                              <option value="US">United States</option>
                              <option value="CA">Canada</option>
                              <option value="UK">United Kingdom</option>
                              <option value="DE">Germany</option>
                              <option value="FR">France</option>
                            </Field>
                            <ErrorMessage name="billingAddress.country" component="div" className="text-red-400 text-sm mt-1" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50">
                        <h3 className="text-lg font-semibold text-white mb-4">Payment Method</h3>
                        
                        <div className="space-y-4">
                          {paymentMethods.map((method) => {
                            const Icon = method.icon;
                            return (
                              <label
                                key={method.type}
                                className={`flex items-center p-4 rounded-lg border cursor-pointer transition-all ${
                                  values.paymentMethod.type === method.type
                                    ? 'border-purple-500 bg-purple-500/10'
                                    : 'border-slate-600 hover:border-slate-500'
                                }`}
                              >
                                <Field
                                  type="radio"
                                  name="paymentMethod.type"
                                  value={method.type}
                                  className="sr-only"
                                />
                                <Icon className="w-6 h-6 text-slate-400 mr-3" />
                                <span className="text-white font-medium">{method.label}</span>
                              </label>
                            );
                          })}
                        </div>

                        {values.paymentMethod.type === 'card' && (
                          <div className="mt-6 space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-slate-300 mb-2">
                                Cardholder Name
                              </label>
                              <Field
                                name="cardName"
                                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="John Doe"
                              />
                              <ErrorMessage name="cardName" component="div" className="text-red-400 text-sm mt-1" />
                            </div>
                            
                            <div>
                              <label className="block text-sm font-medium text-slate-300 mb-2">
                                Card Number
                              </label>
                              <Field
                                name="cardNumber"
                                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="1234 5678 9012 3456"
                              />
                              <ErrorMessage name="cardNumber" component="div" className="text-red-400 text-sm mt-1" />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                  Expiry Date
                                </label>
                                <Field
                                  name="expiryDate"
                                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                  placeholder="MM/YY"
                                />
                                <ErrorMessage name="expiryDate" component="div" className="text-red-400 text-sm mt-1" />
                              </div>
                              
                              <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                  CVV
                                </label>
                                <Field
                                  name="cvv"
                                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                  placeholder="123"
                                />
                                <ErrorMessage name="cvv" component="div" className="text-red-400 text-sm mt-1" />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50">
                        <h3 className="text-lg font-semibold text-white mb-4">Order Review</h3>
                        
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium text-white mb-2">Contact Information</h4>
                            <p className="text-slate-300">{values.email}</p>
                          </div>
                          
                          <div>
                            <h4 className="font-medium text-white mb-2">Billing Address</h4>
                            <p className="text-slate-300">
                              {values.billingAddress.firstName} {values.billingAddress.lastName}<br />
                              {values.billingAddress.address1}<br />
                              {values.billingAddress.city}, {values.billingAddress.state} {values.billingAddress.zipCode}<br />
                              {values.billingAddress.country}
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="font-medium text-white mb-2">Payment Method</h4>
                            <p className="text-slate-300">
                              {paymentMethods.find(m => m.type === values.paymentMethod.type)?.label}
                              {values.paymentMethod.type === 'card' && values.cardNumber && (
                                <span> ending in {values.cardNumber.slice(-4)}</span>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6">
                  <Button
                    type="button"
                    onClick={goToPreviousStep}
                    variant="outline"
                    className={`${currentStep === 1 ? 'invisible' : ''}`}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  
                  <Button
                    type="submit"
                    disabled={!isValid || isProcessing}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Processing...
                      </>
                    ) : currentStep === 3 ? (
                      <>
                        <Lock className="w-4 h-4 mr-2" />
                        Complete Order
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50 sticky top-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Order Summary</h3>
                  
                  <div className="space-y-3 mb-4">
                    {items.map((item) => (
                      <div key={item.game.id} className="flex justify-between text-sm">
                        <span className="text-slate-300 flex-1 mr-2">
                          {item.game.title} × {item.quantity}
                        </span>
                        <span className="text-white font-medium">
                          ${(item.game.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t border-slate-700 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Subtotal</span>
                      <span className="text-white">${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Tax</span>
                      <span className="text-white">${(total * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t border-slate-700 pt-2">
                      <span className="text-white">Total</span>
                      <span className="text-white">${(total * 1.08).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};
