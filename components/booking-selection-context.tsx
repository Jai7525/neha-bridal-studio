"use client";

import * as React from "react";

export interface SelectedSuite {
  numeral: string;
  name: string;
  samplePrice: string;
  functionValue: "Bridal" | "Engagement" | "Reception" | "Party" | "Multiple";
}

export interface SelectedService {
  numeral: string;
  title: string;
  duration: string;
  functionValue: "Bridal" | "Engagement" | "Reception" | "Party" | "Multiple";
}

interface BookingSelectionContextValue {
  selectedSuite: SelectedSuite | null;
  selectedService: SelectedService | null;
  selectSuite: (suite: SelectedSuite | null) => void;
  selectService: (service: SelectedService | null) => void;
  clearSelection: () => void;
}

const BookingSelectionContext =
  React.createContext<BookingSelectionContextValue>({
    selectedSuite: null,
    selectedService: null,
    selectSuite: () => {},
    selectService: () => {},
    clearSelection: () => {},
  });

export function BookingSelectionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedSuite, setSelectedSuite] =
    React.useState<SelectedSuite | null>(null);
  const [selectedService, setSelectedService] =
    React.useState<SelectedService | null>(null);

  const selectSuite = React.useCallback((suite: SelectedSuite | null) => {
    setSelectedSuite(suite);
    if (suite) setSelectedService(null);
  }, []);

  const selectService = React.useCallback(
    (service: SelectedService | null) => {
      setSelectedService(service);
      if (service) setSelectedSuite(null);
    },
    []
  );

  const clearSelection = React.useCallback(() => {
    setSelectedSuite(null);
    setSelectedService(null);
  }, []);

  const value = React.useMemo(
    () => ({
      selectedSuite,
      selectedService,
      selectSuite,
      selectService,
      clearSelection,
    }),
    [selectedSuite, selectedService, selectSuite, selectService, clearSelection]
  );

  return (
    <BookingSelectionContext.Provider value={value}>
      {children}
    </BookingSelectionContext.Provider>
  );
}

export function useBookingSelection() {
  return React.useContext(BookingSelectionContext);
}
