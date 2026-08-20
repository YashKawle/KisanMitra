import useReveal from '../../hooks/useReveal';

// Wraps any block in a scroll-triggered reveal animation.
// `as` lets you change the wrapper element; `delay` staggers children.
const Reveal = ({ children, as: Tag = 'div', delay = 0, className = '', ...rest }) => {
  const [ref, isVisible] = useReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal ${isVisible ? 'reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: isVisible ? `${delay}ms` : '0ms' }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
