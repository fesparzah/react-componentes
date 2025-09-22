/**
 * Componente RelatedPost - Post relacionado reutilizable
 * @param {Object} props - Propiedades del componente
 * @param {string} props.text - Texto del post relacionado
 * @returns {JSX.Element} Elemento div con texto del post
 */
function RelatedPost({ text = "Another post" }) {
  return (
    <div className="related-post">
      {text}
    </div>
  );
}

export default RelatedPost;