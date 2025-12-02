import React from 'react';
import { useUI } from '@/contexts/UIContext';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react'; // Assuming lucide-react is or will be installed

const ThemeToggle = () => {
  const { theme, toggleTheme } = useUI();

  return (
    <Button variant="outline" size="icon" onClick={toggleTheme}>
      {theme === 'dark' ? (
        <Sun className="h-[1.2rem] w-[1.2rem]" />
      ) : (
        <Moon className="h-[1.2rem] w-[1.2rem]" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
};

export default ThemeToggle;
