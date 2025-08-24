import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { title: string; content: React.ReactNode }[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const previousStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="flex flex-col">
      <Stepper steps={steps.map(step => ({ title: step.title }))} currentStep={currentStep} />
      <div className="mt-8">
        {steps[currentStep].content}
      </div>
      <div className="flex justify-between mt-4">
        <button onClick={previousStep} disabled={currentStep === 0} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50">Back</button>
        <button onClick={nextStep} disabled={currentStep === steps.length - 1} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50">Next</button>
      </div>
    </div>
  );
};

export default Wizard;