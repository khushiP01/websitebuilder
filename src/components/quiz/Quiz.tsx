'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import QuizStep from './QuizStep';
import { quizSteps } from '@/lib/quiz/questions';
import { QuizData } from '@/types/quiz';

export default function Quiz() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizData, setQuizData] = useState<Partial<QuizData>>({});
  const [isGenerating, setIsGenerating] = useState(false);

  const currentStepData = quizSteps[currentStep];
  const currentQuestionData = currentStepData?.questions[currentQuestion];
  const totalSteps = quizSteps.reduce((acc, step) => acc + step.questions.length, 0);
  const currentStepNumber = quizSteps
    .slice(0, currentStep)
    .reduce((acc, step) => acc + step.questions.length, 0) + currentQuestion + 1;

  const handleAnswer = (value: unknown) => {
    if (currentQuestionData) {
      setQuizData(prev => ({
        ...prev,
        [currentQuestionData.id]: value
      }));
    }
  };

  const handleNext = () => {
    if (currentQuestion < currentStepData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else if (currentStep < quizSteps.length - 1) {
      setCurrentStep(currentStep + 1);
      setCurrentQuestion(0);
    } else {
      // Last question - generate website
      generateWebsite();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setCurrentQuestion(quizSteps[currentStep - 1].questions.length - 1);
    }
  };

  const generateWebsite = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-website', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(quizData),
      });

      if (!response.ok) {
        throw new Error('Failed to generate website');
      }

      const websiteData = await response.json();
      
      // Store website data in localStorage for the builder
      localStorage.setItem('generatedWebsite', JSON.stringify(websiteData));
      
      // Navigate to builder
      router.push('/dashboard');
    } catch (error) {
      console.error('Error generating website:', error);
      alert('Failed to generate website. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Generating Your Website</h2>
          <p className="text-gray-600">Our AI is creating your personalized website...</p>
        </motion.div>
      </div>
    );
  }

  if (!currentQuestionData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Website Builder</span>
            </div>
            <div className="text-sm text-gray-600">
              {currentStepData.title}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        <AnimatePresence mode="wait">
          <QuizStep
            key={`${currentStep}-${currentQuestion}`}
            question={currentQuestionData}
            value={quizData[currentQuestionData.id]}
            onChange={handleAnswer}
            onNext={handleNext}
            onPrevious={handlePrevious}
            isFirst={currentStep === 0 && currentQuestion === 0}
            isLast={currentStep === quizSteps.length - 1 && currentQuestion === currentStepData.questions.length - 1}
            currentStep={currentStepNumber}
            totalSteps={totalSteps}
          />
        </AnimatePresence>
      </main>
    </div>
  );
}

