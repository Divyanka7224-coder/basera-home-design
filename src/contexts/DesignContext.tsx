import React, { createContext, useContext, useState } from 'react';
import type { SpaceInput, DesignData, ViewMode } from '../lib/types';

interface DesignContextType {
  spaceInput: SpaceInput | null;
  generatedDesigns: DesignData[];
  currentDesign: DesignData | null;
  viewMode: ViewMode;
  setSpaceInput: (input: SpaceInput | null) => void;
  setGeneratedDesigns: (designs: DesignData[]) => void;
  setCurrentDesign: (design: DesignData | null) => void;
  setViewMode: (mode: ViewMode) => void;
}

const DesignContext = createContext<DesignContextType | undefined>(undefined);

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const [spaceInput, setSpaceInput] = useState<SpaceInput | null>(null);
  const [generatedDesigns, setGeneratedDesigns] = useState<DesignData[]>([]);
  const [currentDesign, setCurrentDesign] = useState<DesignData | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('2d');

  return (
    <DesignContext.Provider
      value={{
        spaceInput,
        generatedDesigns,
        currentDesign,
        viewMode,
        setSpaceInput,
        setGeneratedDesigns,
        setCurrentDesign,
        setViewMode,
      }}
    >
      {children}
    </DesignContext.Provider>
  );
}

export function useDesign() {
  const context = useContext(DesignContext);
  if (!context) {
    throw new Error('useDesign must be used within a DesignProvider');
  }
  return context;
}
