import React from 'react';

interface Step {
  title: string;
  description?: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step.title} className="relative">
            {index !== 0 && <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className={index <= currentStep ? "w-full border-t-2 border-indigo-600" : "w-full border-t-2 border-gray-300"}></div>
            </div>}
            <span className={index <= currentStep ? "flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600" : "flex items-center justify-center w-8 h-8 rounded-full bg-gray-300"}>
              {index + 1}
            </span>
            <span className="ml-4 text-sm font-medium text-gray-500">{step.title}</span>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;