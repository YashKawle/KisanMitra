const FeatureCard = ({ title, description, image, accent, fallbackImage }) => {
  const handleImageError = (event) => {
    if (fallbackImage && event.currentTarget.src !== fallbackImage) {
      event.currentTarget.src = fallbackImage;
    }
  };

  return (
    <article className="feature-card" style={{ '--accent': accent }}>
      <div className="feature-card__image">
        <img src={image} alt={title} onError={handleImageError} />
      </div>
      <div className="feature-card__content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
};

export default FeatureCard;
