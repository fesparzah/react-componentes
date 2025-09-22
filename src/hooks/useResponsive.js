import { useState, useEffect } from 'react';

/**
 * Hook personalizado para manejar breakpoints responsivos
 * @returns {Object} Objeto con información sobre el dispositivo actual
 */
function useResponsive() {
  const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
  });

  const [deviceType, setDeviceType] = useState('desktop');

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setWindowSize({
        width,
        height,
      });

      // Determinar tipo de dispositivo basado en width
      if (width < 576) {
        setDeviceType('mobile');
      } else if (width >= 576 && width < 768) {
        setDeviceType('mobile-landscape');
      } else if (width >= 768 && width < 992) {
        setDeviceType('tablet');
      } else if (width >= 992 && width < 1200) {
        setDeviceType('desktop');
      } else {
        setDeviceType('desktop-large');
      }
    }

    // Ejecutar al cargar
    handleResize();

    // Agregar event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return {
    windowSize,
    deviceType,
    isMobile: deviceType === 'mobile' || deviceType === 'mobile-landscape',
    isTablet: deviceType === 'tablet',
    isDesktop: deviceType === 'desktop' || deviceType === 'desktop-large',
    breakpoints: {
      xs: windowSize.width < 576,
      sm: windowSize.width >= 576 && windowSize.width < 768,
      md: windowSize.width >= 768 && windowSize.width < 992,
      lg: windowSize.width >= 992 && windowSize.width < 1200,
      xl: windowSize.width >= 1200,
    }
  };
}

export default useResponsive;