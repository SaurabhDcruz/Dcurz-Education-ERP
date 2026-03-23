import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { ConfigProvider, theme } from 'antd';
import useGlassTheme from '../themes/glassTheme';

export type ThemeType = 'modern-light' | 'professional-dark' | 'vibrant-corporate' | 'glass';

interface ThemeContextType {
  currentTheme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  chartColors: string[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(() => {
    const savedTheme = localStorage.getItem('erp-theme');
    return (savedTheme as ThemeType) || 'modern-light';
  });

  useEffect(() => {
    localStorage.setItem('erp-theme', currentTheme);
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Update body background and text colors based on theme
    if (currentTheme === 'professional-dark') {
      document.body.style.backgroundColor = '#000000';
      document.body.style.color = '#ffffff';
    } else if (currentTheme === 'vibrant-corporate') {
      document.body.style.backgroundColor = '#f0f2f5';
      document.body.style.color = '#000000';
    } else if (currentTheme === 'glass') {
      document.body.style.backgroundColor = '#f0f2f5';
      document.body.style.backgroundImage = 'radial-gradient(circle at 20% 30%, #e6f7ff 0%, transparent 40%), radial-gradient(circle at 80% 70%, #f9f0ff 0%, transparent 40%)';
      document.body.style.color = '#000000';
    } else {
      document.body.style.backgroundColor = '#f5f5f5';
      document.body.style.color = '#000000';
    }
  }, [currentTheme]);

  const setTheme = (theme: ThemeType) => {
    setCurrentTheme(theme);
  };

  const glassThemeProps = useGlassTheme();

  const getAntdTheme = useCallback(() => {
    switch (currentTheme) {
      case 'professional-dark':
        return {
          algorithm: theme.darkAlgorithm,
          token: {
            colorPrimary: '#177ddc',
            borderRadius: 6,
            colorBgBase: '#000000',
            colorBgContainer: '#141414',
          },
        };
      case 'vibrant-corporate':
        return {
          algorithm: theme.defaultAlgorithm,
          token: {
            colorPrimary: '#722ed1',
            borderRadius: 8,
            colorBgBase: '#f0f2f5',
            colorBgContainer: '#ffffff',
            colorInfo: '#13c2c2',
            colorSuccess: '#52c41a',
            colorWarning: '#faad14',
            colorError: '#f5222d',
          },
        };
      case 'glass':
        return {
          algorithm: theme.defaultAlgorithm,
          token: {
            borderRadius: 12,
            colorPrimary: '#1677ff',
          },
        };
      case 'modern-light':
      default:
        return {
          algorithm: theme.defaultAlgorithm,
          token: {
            colorPrimary: '#1677ff',
            borderRadius: 6,
            colorBgBase: '#f5f5f5',
            colorBgContainer: '#ffffff',
          },
        };
    }
  }, [currentTheme]);

  const getChartColors = useCallback(() => {
    switch (currentTheme) {
      case 'professional-dark':
        return ['#177ddc', '#13c2c2', '#52c41a', '#faad14', '#f5222d', '#722ed1'];
      case 'vibrant-corporate':
        return ['#722ed1', '#eb2f96', '#13c2c2', '#faad14', '#52c41a', '#1677ff'];
      case 'glass':
        return ['#1677ff', '#13c2c2', '#52c41a', '#faad14', '#f5222d', '#722ed1'];
      case 'modern-light':
      default:
        return ['#1677ff', '#13c2c2', '#52c41a', '#faad14', '#f5222d', '#722ed1'];
    }
  }, [currentTheme]);

  const currentConfigProps = useMemo(() => {
    if (currentTheme === 'glass') {
      return glassThemeProps;
    }
    return { theme: getAntdTheme() };
  }, [currentTheme, glassThemeProps, getAntdTheme]);

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, chartColors: getChartColors() }}>
      <ConfigProvider {...currentConfigProps}>
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
};
