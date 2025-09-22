import SidebarCard from '../../common/SidebarCard/SidebarCard';

/**
 * Componente Sidebar - Barra lateral con tarjetas
 * @returns {JSX.Element} Elemento aside con todas las tarjetas
 */
function Sidebar() {
  // Datos de las tarjetas del sidebar
  const sidebarCards = [
    {
      imageUrl: "http://lorempixel.com/300/200/sports/",
      imageAlt: "Sports image",
      text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Placeat, et!"
    },
    {
      imageUrl: "http://lorempixel.com/300/200/city/",
      imageAlt: "City image", 
      text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Placeat, et!"
    },
    {
      imageUrl: "http://lorempixel.com/300/200/animals/",
      imageAlt: "Animals image",
      text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Placeat, et!"
    }
  ];

  return (
    <aside className="sidebar">
      {sidebarCards.map((card, index) => (
        <SidebarCard
          key={index}
          imageUrl={card.imageUrl}
          imageAlt={card.imageAlt}
          text={card.text}
        />
      ))}
    </aside>
  );
}

export default Sidebar;