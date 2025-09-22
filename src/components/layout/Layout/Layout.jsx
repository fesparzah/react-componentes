import { useEffect } from 'react';
import Header from '../Header/Header';
import ContentSection from '../../sections/ContentSection/ContentSection';
import Sidebar from '../Sidebar/Sidebar';
import RelatedPost from '../../common/RelatedPost/RelatedPost';
import Footer from '../Footer/Footer';
import useResponsive from '../../../hooks/useResponsive';

/**
 * Componente Layout - Contenedor principal con grid responsivo
 * @returns {JSX.Element} Contenedor con toda la estructura del grid
 */
function Layout() {
  const { deviceType, isMobile, windowSize } = useResponsive();

  // Log para desarrollo (quitar en producción)
  useEffect(() => {
    console.log(`Dispositivo actual: ${deviceType}, Ancho: ${windowSize.width}px`);
  }, [deviceType, windowSize]);

  return (
    <div className="container" data-device={deviceType}>
      {/* Header interno */}
      <Header />
      
      {/* Contenido principal */}
      <ContentSection />
      
      {/* Barra lateral */}
      <Sidebar />
      
      {/* Posts relacionados - Mostrar menos en móvil */}
      <RelatedPost text="Another post" />
      <RelatedPost text="Another post" />
      <RelatedPost text="Another post" />
      {!isMobile && <RelatedPost text="Another post" />}
      {!isMobile && <RelatedPost text="Another post" />}
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Layout;
