import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const DivisionContext = createContext(null);

/**
 * Shares the selected division (Expertise tabs) so the header, hero and
 * mega-menu can jump straight to a specific division.
 */
export function DivisionProvider({ children }) {
  const [active, setActive] = useState('franchise');

  /** `key` omitted → reset to the first division and let the #expertise hash scroll. */
  const goToDivision = useCallback((key) => {
    setActive(key ?? 'franchise');
  }, []);

  const value = useMemo(() => ({ active, setActive, goToDivision }), [active, goToDivision]);
  return <DivisionContext.Provider value={value}>{children}</DivisionContext.Provider>;
}

export function useDivision() {
  const ctx = useContext(DivisionContext);
  if (!ctx) throw new Error('useDivision must be used inside <DivisionProvider>');
  return ctx;
}
