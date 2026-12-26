import React, { createContext, useState, ReactNode } from 'react';
import { CategoryLink } from '@/lib/catalogue';

export interface MenuContextType {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  categories: CategoryLink[];
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

interface MenuProviderProps {
  children: ReactNode;
  categories?: CategoryLink[];
}

const MenuProvider = ({ children, categories = [] }: MenuProviderProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <MenuContext.Provider value={{ isOpen, setIsOpen, categories }}>
      {children}
    </MenuContext.Provider>
  );
};

export { MenuContext as default, MenuProvider };
