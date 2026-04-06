'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';

const steps = ["Basic Details", "Community", "Professional", "Preferences"];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      router.push('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        
        {/* Progress Header */}
        <div className="bg-crimson-800 p-6 text-white relative">
          <div className="flex justify-between mb-2">
            {steps.map((step, idx) => (
              <div key={idx} className={`text-xs font-semibold ${idx === currentStep ? 'text-gold-400' : (idx < currentStep ? 'text-crimson-200' : 'text-crimson-400/50')}`}>
                 Step {idx + 1}
              </div>
            ))}
          </div>
          <div className="w-full bg-crimson-900 h-2 rounded-full overflow-hidden">
             <div 
               className="bg-gold-500 h-full transition-all duration-500 ease-in-out" 
               style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
             />
          </div>
          <h2 className="text-2xl font-bold mt-4">{steps[currentStep]}</h2>
        </div>

        <form onSubmit={handleNext} className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 0 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                      <input type="text" required className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-crimson-500 focus:border-crimson-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                      <input type="text" required className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-crimson-500 focus:border-crimson-500" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2"><input type="radio" name="gender" required className="text-crimson-600 focus:ring-crimson-500" /> Male</label>
                      <label className="flex items-center gap-2"><input type="radio" name="gender" required className="text-crimson-600 focus:ring-crimson-500" /> Female</label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
                    <input type="date" required className="w-full px-4 py-2 border border-slate-300 rounded-md" />
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="space-y-6">
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Sub-caste</label>
                      <select required className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-crimson-500">
                        <option value="">Select Sub-caste</option>
                        <option>Srivastava</option>
                        <option>Mathur</option>
                        <option>Saxena</option>
                        <option>Bhatnagar</option>
                        <option>Asthana</option>
                        <option>Nigam</option>
                        <option>Kulshrestha</option>
                      </select>
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Gotra</label>
                      <input type="text" placeholder="e.g. Kashyap" className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-crimson-500" />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Manglik Status</label>
                      <select required className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-crimson-500">
                        <option>Non-Manglik</option>
                        <option>Manglik</option>
                        <option>Anshik Manglik</option>
                      </select>
                   </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Highest Education</label>
                      <input type="text" required placeholder="e.g. B.Tech, MBA" className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-crimson-500" />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Occupation</label>
                      <input type="text" required placeholder="e.g. Software Engineer" className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-crimson-500" />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Annual Income</label>
                      <select required className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-crimson-500">
                        <option>Less than 5 LPA</option>
                        <option>5 - 10 LPA</option>
                        <option>10 - 20 LPA</option>
                        <option>20+ LPA</option>
                      </select>
                   </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6 text-center py-8">
                   <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                   <h3 className="text-xl font-bold text-slate-800">You're almost there!</h3>
                   <p className="text-slate-600 mb-6">Your profile is taking great shape. Tell us your partner preferences to start getting matching profiles.</p>
                   {/* Partner prefs mocked for MVP flow */}
                   <div className="grid grid-cols-2 gap-4 text-left">
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Min Partner Age</label>
                          <input type="number" defaultValue="22" className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm" />
                       </div>
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Max Partner Age</label>
                          <input type="number" defaultValue="28" className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm" />
                       </div>
                   </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-between pt-6 border-t border-slate-100">
            {currentStep > 0 ? (
              <button type="button" onClick={handleBack} className="px-6 py-2 border border-slate-300 text-slate-700 font-medium rounded-md hover:bg-slate-50 transition-colors flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}
            <button type="submit" className="px-8 py-2 bg-crimson-700 text-white font-medium rounded-md hover:bg-crimson-800 shadow-md transition-colors flex items-center gap-2">
              {currentStep === steps.length - 1 ? "Complete Profile" : "Next"} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
