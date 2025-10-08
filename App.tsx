import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { Question } from './types';
import { quizContentExam } from './data/quizData';
import { SunIcon, MoonIcon, ShuffleIcon, CheckCircleIcon, XCircleIcon, SquareIcon, CheckSquareIcon, XSquareIcon } from './components/Icons';

type Theme = 'light' | 'dark';

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const SectionSelector: React.FC<{
  sections: string[];
  selectedSections: string[];
  onSelectionChange: (selected: string[]) => void;
}> = ({ sections, selectedSections, onSelectionChange }) => {
  const handleCheckboxChange = (section: string) => {
    const newSelection = selectedSections.includes(section)
      ? selectedSections.filter((s) => s !== section)
      : [...selectedSections, section];
    onSelectionChange(newSelection);
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 mb-6">
      <h2 className="text-lg font-semibold mb-3 text-slate-800 dark:text-slate-200">Select Sections to Practice</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {sections.map((section) => (
          <label key={section} className="flex items-center space-x-2 cursor-pointer text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 dark:bg-slate-700 dark:border-slate-600"
              checked={selectedSections.includes(section)}
              onChange={() => handleCheckboxChange(section)}
            />
            <span>{section}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [theme, setTheme] = useState<Theme>('light');
  const allSections = useMemo(() => quizContentExam.quiz.map(s => s.section), []);
  const [selectedSections, setSelectedSections] = useState<string[]>(allSections);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<Record<number, string | string[]>>({});
  const [quizKey, setQuizKey] = useState<number>(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const loadAndShuffleQuestions = useCallback(() => {
    const filteredQuestions = quizContentExam.quiz
      .filter(section => selectedSections.includes(section.section))
      .flatMap(section => section.questions);
    setQuestions(shuffleArray(filteredQuestions));
    setUserAnswers({});
    setCurrentQuestionIndex(0);
    setIsQuizFinished(false);
  }, [selectedSections]);


  useEffect(() => {
    loadAndShuffleQuestions();
  }, [selectedSections, quizKey, loadAndShuffleQuestions]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleShuffle = () => {
    setQuizKey(prevKey => prevKey + 1);
  };
  
  const handleAnswer = (questionId: number, selectedOption: string) => {
    const question = questions.find(q => q.id === questionId);
    if (!question) return;

    const isMultiChoice = Array.isArray(question.answer);

    if (isMultiChoice) {
      const currentAnswers = (userAnswers[questionId] as string[] | undefined) || [];
      const newAnswers = currentAnswers.includes(selectedOption)
        ? currentAnswers.filter(a => a !== selectedOption)
        : [...currentAnswers, selectedOption];
      setUserAnswers(prev => ({ ...prev, [questionId]: newAnswers }));
    } else {
      if (userAnswers[questionId]) return; // Prevent changing single choice answer
      setUserAnswers(prev => ({ ...prev, [questionId]: selectedOption }));
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setIsQuizFinished(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prevIndex => prevIndex - 1);
    }
  };

  const { score, answeredCount } = useMemo(() => {
    let correct = 0;
    
    const answeredIds = Object.keys(userAnswers).filter(id => {
        const answer = userAnswers[Number(id)];
        return Array.isArray(answer) ? answer.length > 0 : !!answer;
    });

    for (const questionId of answeredIds) {
      const question = questions.find(q => q.id === Number(questionId));
      const userAnswer = userAnswers[Number(questionId)];

      if (question && userAnswer) {
        if (Array.isArray(question.answer)) {
            const correctAnswer = [...question.answer].sort();
            const givenAnswer = [...(userAnswer as string[])].sort();
            if (JSON.stringify(correctAnswer) === JSON.stringify(givenAnswer)) {
                correct++;
            }
        } else {
            if (question.answer === userAnswer) {
                correct++;
            }
        }
      }
    }
    return { score: correct, answeredCount: answeredIds.length };
  }, [userAnswers, questions]);

  const currentQuestion = questions[currentQuestionIndex];
  
  const isNextDisabled = !currentQuestion || !userAnswers[currentQuestion.id] || (Array.isArray(userAnswers[currentQuestion.id]) && (userAnswers[currentQuestion.id] as string[]).length === 0);

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-200 transition-colors duration-300 font-sans">
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">DataViz Prelims Reviewer</h1>
          <div className="flex items-center space-x-2 sm:space-x-4">
            {questions.length > 0 && (
              <div className="text-sm font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">
                <span>Score: <span className="font-bold text-indigo-600 dark:text-indigo-400">{score}</span></span>
                <span className="hidden sm:inline">
                  <span className="mx-2 text-slate-300 dark:text-slate-600">|</span>
                  <span>{answeredCount} / {questions.length} Answered</span>
                </span>
              </div>
            )}
            <button onClick={handleShuffle} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" aria-label="Shuffle questions">
              <ShuffleIcon className="w-6 h-6 text-slate-600 dark:text-slate-300" />
            </button>
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" aria-label="Toggle theme">
              {theme === 'light' ? <MoonIcon className="w-6 h-6 text-slate-600" /> : <SunIcon className="w-6 h-6 text-slate-300" />}
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-6">
        <SectionSelector 
          sections={allSections}
          selectedSections={selectedSections}
          onSelectionChange={setSelectedSections}
        />

        {isQuizFinished && (
          <React.Fragment>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 text-center mb-6">
              <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-2">Quiz Complete!</h2>
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-4">
                Your final score is <span className="font-bold text-indigo-600 dark:text-indigo-400">{score}</span> out of <span className="font-bold">{questions.length}</span>.
              </p>
              <div className="text-5xl font-extrabold text-indigo-500 dark:text-indigo-400 mb-6">
                {questions.length > 0 ? Math.round((score / questions.length) * 100) : 0}%
              </div>
              <button 
                onClick={handleShuffle}
                className="bg-indigo-600 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-800 transition-transform transform hover:scale-105 flex items-center justify-center mx-auto"
              >
                <ShuffleIcon className="w-5 h-5 mr-2" />
                Take Again
              </button>
            </div>

            <div className="mt-10">
                <h3 className="text-2xl font-bold text-center mb-6 text-slate-800 dark:text-slate-200">Review Answers</h3>
                <div className="space-y-6">
                    {questions.map((q, index) => {
                        const userAnswer = userAnswers[q.id];
                        const isMultiChoice = Array.isArray(q.answer);

                        const isQuestionCorrect = () => {
                            if (userAnswer === undefined || (isMultiChoice && (userAnswer as string[]).length === 0)) return false;
                            if (isMultiChoice) {
                                return JSON.stringify((q.answer as string[]).sort()) === JSON.stringify(((userAnswer as string[])).sort());
                            }
                            return userAnswer === q.answer;
                        };
                        const wasCorrect = isQuestionCorrect();
                        const wasAnswered = userAnswer !== undefined && (!isMultiChoice || (userAnswer as string[]).length > 0);

                        return (
                            <div key={q.id} className={`bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border-l-4 ${
                                wasAnswered ? (wasCorrect ? 'border-green-500' : 'border-red-500') : 'border-slate-300 dark:border-slate-600'
                            }`}>
                                <div className="flex items-start">
                                    <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0 ${
                                        wasAnswered ? (wasCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white') : 'bg-slate-300 dark:bg-slate-600 text-slate-700 dark:text-slate-200'
                                    }`}>{index + 1}</span>
                                    <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{q.question}</p>
                                </div>
                                
                                <div className="space-y-3 mt-4 pl-11">
                                    {q.options.map(option => {
                                        const isCorrectOption = isMultiChoice ? q.answer.includes(option) : q.answer === option;
                                        const isSelectedByUser = isMultiChoice ? ((userAnswer as string[]) || []).includes(option) : userAnswer === option;

                                        let optionClasses = "flex items-center p-3 rounded-lg border text-left ";
                                        let icon;

                                        if (isCorrectOption) {
                                            optionClasses += "bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-700 text-slate-800 dark:text-slate-200";
                                            icon = isMultiChoice 
                                                ? <CheckSquareIcon className="w-6 h-6 mr-3 text-green-600" />
                                                : <CheckCircleIcon className="w-6 h-6 mr-3 text-green-600" />;
                                        } else if (isSelectedByUser && !isCorrectOption) {
                                            optionClasses += "bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-700 text-slate-800 dark:text-slate-200 line-through";
                                            icon = isMultiChoice
                                                ? <XSquareIcon className="w-6 h-6 mr-3 text-red-600" />
                                                : <XCircleIcon className="w-6 h-6 mr-3 text-red-600" />;
                                        } else {
                                            optionClasses += "bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400";
                                            icon = isMultiChoice 
                                                ? <SquareIcon className="w-6 h-6 mr-3 text-slate-400" />
                                                : <div className="w-5 h-5 mr-[14px] ml-[2px] rounded-full border-2 border-slate-400 flex-shrink-0"></div>;
                                        }
                                        
                                        return (
                                            <div key={option} className={optionClasses}>
                                                {icon}
                                                <span className="flex-1">{option}</span>
                                            </div>
                                        );
                                    })}
                                </div>

                                {q.explanation && (
                                    <div className="mt-4 p-4 rounded-lg bg-slate-100 dark:bg-slate-700/50 pl-11">
                                        <p className="text-slate-600 dark:text-slate-300">
                                            <span className="font-bold">Explanation: </span>{q.explanation}
                                        </p>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
          </React.Fragment>
        )}

        {!isQuizFinished && currentQuestion && (
            <React.Fragment>
                <div key={currentQuestion.id} className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
                    {(() => {
                        const q = currentQuestion;
                        const index = currentQuestionIndex;
                        const isMultiChoice = Array.isArray(q.answer);
                        const userAnswer = userAnswers[q.id];
                        const isAnswered = userAnswer !== undefined;
                        const isCorrect = isMultiChoice 
                            ? JSON.stringify((q.answer as string[]).sort()) === JSON.stringify(((userAnswer as string[]) || []).sort())
                            : userAnswer === q.answer;

                        return (
                        <>
                            <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center">
                                <span className="bg-indigo-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4">{index + 1}</span>
                                <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{q.question}</p>
                            </div>
                            <span className="text-sm font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap ml-4">1 / 1 point</span>
                            </div>
                            
                            <div className="space-y-3">
                            {q.options.map(option => {
                                const isSelectedOption = isMultiChoice 
                                    ? ((userAnswer as string[]) || []).includes(option)
                                    : userAnswer === option;

                                let optionClasses = "flex items-center p-4 rounded-lg border-2 transition-all duration-200";
                                
                                if (isMultiChoice) {
                                    optionClasses += " cursor-pointer";
                                    if (isSelectedOption) {
                                        optionClasses += " border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30";
                                    } else {
                                        optionClasses += " border-slate-300 dark:border-slate-600 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20";
                                    }
                                } else {
                                    if (isAnswered) {
                                        optionClasses += " cursor-not-allowed";
                                        if (q.answer === option) {
                                            optionClasses += " border-green-500 bg-green-50 dark:bg-green-900/30";
                                        } else if (isSelectedOption) {
                                            optionClasses += " border-red-500 bg-red-50 dark:bg-red-900/30";
                                        } else {
                                            optionClasses += " border-slate-300 dark:border-slate-600 opacity-70";
                                        }
                                    } else {
                                        optionClasses += " cursor-pointer border-slate-300 dark:border-slate-600 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20";
                                    }
                                }

                                return (
                                <div key={option} onClick={() => handleAnswer(q.id, option)} className={optionClasses}>
                                    <div className="w-6 h-6 flex-shrink-0 mr-4">
                                    {isMultiChoice ? (
                                        isSelectedOption 
                                            ? <CheckSquareIcon className="text-indigo-600 dark:text-indigo-400 w-6 h-6" /> 
                                            : <SquareIcon className="text-slate-400 dark:text-slate-500 w-6 h-6" />
                                    ) : (
                                        <>
                                            {isAnswered && q.answer === option && <CheckCircleIcon className="text-green-500 w-6 h-6" />}
                                            {isAnswered && isSelectedOption && q.answer !== option && <XCircleIcon className="text-red-500 w-6 h-6" />}
                                            {!isAnswered && <div className="w-5 h-5 rounded-full border-2 border-slate-400 dark:border-slate-500"></div>}
                                            {isAnswered && !isSelectedOption && q.answer !== option && <div className="w-5 h-5 rounded-full border-2 border-slate-400 dark:border-slate-500 opacity-70"></div>}
                                        </>
                                    )}
                                    </div>
                                    <span className="text-slate-700 dark:text-slate-300">{option}</span>
                                </div>
                                );
                            })}
                            </div>

                            {isAnswered && !isMultiChoice && !isCorrect && (
                            <div className="mt-4 p-4 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800">
                                <p className="font-semibold text-red-800 dark:text-red-200">
                                <span className="font-bold">Correct Answer: </span>{q.answer}
                                </p>
                            </div>
                            )}
                            {isAnswered && !isMultiChoice && q.explanation && (
                            <div className="mt-4 p-4 rounded-lg bg-slate-100 dark:bg-slate-700/50">
                                <p className="text-slate-600 dark:text-slate-300">
                                <span className="font-bold">Explanation: </span>{q.explanation}
                                </p>
                            </div>
                            )}
                        </>
                        );
                    })()}
                </div>
                <div className="mt-6 flex justify-between items-center">
                    <button 
                        onClick={handlePrevious} 
                        disabled={currentQuestionIndex === 0}
                        className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-6 py-2 rounded-lg shadow-sm hover:bg-slate-300 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        aria-label="Previous question"
                    >
                        Previous
                    </button>
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        Question {currentQuestionIndex + 1} of {questions.length}
                    </span>
                    <button 
                        onClick={handleNext} 
                        disabled={isNextDisabled}
                        className="bg-indigo-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 transition-colors"
                        aria-label="Next question"
                    >
                        {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                    </button>
                </div>
            </React.Fragment>
        )}

        {!isQuizFinished && !currentQuestion && questions.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-300">No questions to display.</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Please select at least one section to begin the quiz.</p>
          </div>
        )}
      </main>
    </div>
  );
}