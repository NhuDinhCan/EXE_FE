import React, { createContext, useContext, useState, useCallback } from 'react';

const SurveyContext = createContext(null);

export const SurveyProvider = ({ children }) => {
  const [answers, setAnswers]         = useState({});
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult]           = useState(null);

  const saveAnswer = useCallback((questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  }, []);

  const resetSurvey = useCallback(() => {
    setAnswers({});
    setCurrentStep(0);
    setResult(null);
  }, []);

  const totalAnswered = Object.keys(answers).length;

  return (
    <SurveyContext.Provider value={{
      answers, currentStep, setCurrentStep,
      result, setResult,
      saveAnswer, resetSurvey,
      totalAnswered,
    }}>
      {children}
    </SurveyContext.Provider>
  );
};

export const useSurvey = () => {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error('useSurvey must be used inside SurveyProvider');
  return ctx;
};