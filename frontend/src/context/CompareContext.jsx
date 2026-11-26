import React, { createContext, useContext, useState, useEffect } from 'react';

const CompareContext = createContext(null);

export const CompareProvider = ({ children }) => {
  const [selectedCoffees, setSelectedCoffees] = useState(() => {
    try {
      const saved = localStorage.getItem('kopi_compare_list');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCompareOpen, setIsCompareOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('kopi_compare_list', JSON.stringify(selectedCoffees));
  }, [selectedCoffees]);

  const addToCompare = (coffee) => {
    if (selectedCoffees.some((c) => c.id === coffee.id)) {
      return;
    }
    if (selectedCoffees.length >= 2) {
      // Replace the second one or show notice
      setSelectedCoffees([selectedCoffees[0], coffee]);
    } else {
      setSelectedCoffees([...selectedCoffees, coffee]);
    }
  };

  const removeFromCompare = (coffeeId) => {
    setSelectedCoffees(selectedCoffees.filter((c) => c.id !== coffeeId));
  };

  const clearCompare = () => {
    setSelectedCoffees([]);
  };

  const isInCompare = (coffeeId) => {
    return selectedCoffees.some((c) => c.id === coffeeId);
  };

  return (
    <CompareContext.Provider
      value={{
        selectedCoffees,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        isCompareOpen,
        setIsCompareOpen,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};
