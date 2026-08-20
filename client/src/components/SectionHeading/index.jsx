const SectionHeading = ({ eyebrow, title, description, align = 'center' }) => {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow ? <h1 className="section-heading__eyebrow">{eyebrow}</h1> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
};

export default SectionHeading;
