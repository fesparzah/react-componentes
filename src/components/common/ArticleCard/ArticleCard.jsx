/**
 * Componente ArticleCard - Tarjeta de artículo reutilizable
 * @param {Object} props - Propiedades del componente
 * @param {string} props.title - Título del artículo
 * @param {string[]} props.paragraphs - Array de párrafos del artículo
 * @returns {JSX.Element} Elemento article con contenido
 */
function ArticleCard({ title, paragraphs }) {
  return (
    <article className="article">
      <h2>{title}</h2>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </article>
  );
}

export default ArticleCard;