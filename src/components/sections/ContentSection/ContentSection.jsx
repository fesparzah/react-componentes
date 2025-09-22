import ArticleCard from '../../common/ArticleCard/ArticleCard';

/**
 * Componente ContentSection - Sección principal con artículos
 * @returns {JSX.Element} Elemento main con todos los artículos
 */
function ContentSection() {
  // Datos de los artículos
  const articles = [
    {
      title: "Title",
      paragraphs: [
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi architecto expedita voluptatibus quisquam minima doloribus, nihil perspiciatis atque in deleniti.",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, dolores.",
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia, quos."
      ]
    },
    {
      title: "Title",
      paragraphs: [
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi architecto expedita voluptatibus quisquam minima doloribus, nihil perspiciatis atque in deleniti.",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, dolores.",
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia, quos."
      ]
    },
    {
      title: "Title", 
      paragraphs: [
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi architecto expedita voluptatibus quisquam minima doloribus, nihil perspiciatis atque in deleniti.",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, dolores.",
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia, quos."
      ]
    }
  ];

  return (
    <main className="content">
      {articles.map((article, index) => (
        <ArticleCard
          key={index}
          title={article.title}
          paragraphs={article.paragraphs}
        />
      ))}
    </main>
  );
}

export default ContentSection;