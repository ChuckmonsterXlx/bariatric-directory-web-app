import React from 'react';
import { motion } from 'framer-motion';

const RegistrationProgress = ({ steps, currentStep }) => {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <div className="flex flex-col items-center text-center">
              <motion.div
                animate={currentStep >= step.number ? "active" : "inactive"}
                variants={{
                  active: { scale: 1.1, backgroundColor: "#2563EB", color: "#FFFFFF" },
                  inactive: { scale: 1, backgroundColor: "#E5E7EB", color: "#6B7280" }
                }}
                transition={{ duration: 0.3 }}
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
              >
                {currentStep > step.number ? '✓' : <step.icon className="h-6 w-6" />}
              </motion.div>
              <p className={`mt-2 text-xs sm:text-sm font-medium ${currentStep >= step.number ? 'text-blue-600' : 'text-gray-500'}`}>
                {step.title}
              </p>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 h-1 mx-2 sm:mx-4 bg-gray-200 rounded-full">
                <motion.div
                  className="h-1 bg-blue-600 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: currentStep > step.number ? '100%' : '0%' }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default RegistrationProgress;