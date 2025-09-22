/**
 * Componente SidebarCard - Tarjeta del sidebar con imagen
 * @param {Object} props - Propiedades del componente
 * @param {string} props.imageUrl - URL de la imagen
 * @param {string} props.imageAlt - Texto alternativo de la imagen
 * @param {string} props.text - Texto descriptivo
 * @returns {JSX.Element} Elemento div con imagen y texto
 */
function SidebarCard({ imageUrl, imageAlt, text }) {
  return (
    <div>
      <img src={imageUrl} alt={imageAlt} />
      <p>{text}</p>
    </div>
  );
}

export default SidebarCard;