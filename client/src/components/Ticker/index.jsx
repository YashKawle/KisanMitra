// Mandi-board style scrolling price ticker — the page's signature motif.
const defaultRates = [
  { crop: 'Paddy (Common)', price: '₹2,183', unit: '/qtl', trend: 'up' },
  { crop: 'Basmati Paddy', price: '₹3,450', unit: '/qtl', trend: 'up' },
  { crop: 'Wheat', price: '₹2,125', unit: '/qtl', trend: 'down' },
  { crop: 'Mustard', price: '₹5,650', unit: '/qtl', trend: 'up' },
  { crop: 'Maize', price: '₹1,962', unit: '/qtl', trend: 'flat' },
  { crop: 'Soybean', price: '₹4,210', unit: '/qtl', trend: 'down' },
  { crop: 'Gram (Chana)', price: '₹5,335', unit: '/qtl', trend: 'up' },
];

const trendIcon = { up: 'fa-caret-up', down: 'fa-caret-down', flat: 'fa-minus' };

const Ticker = ({ rates = defaultRates }) => {
  const doubled = [...rates, ...rates];

  return (
    <div className="mandi-ticker" role="marquee" aria-label="Live mandi price ticker">
      <div className="mandi-ticker__track">
        {doubled.map((item, idx) => (
          <span className={`mandi-ticker__item mandi-ticker__item--${item.trend}`} key={`${item.crop}-${idx}`}>
            <i className={`fas ${trendIcon[item.trend]}`} aria-hidden="true"></i>
            <strong>{item.crop}</strong>
            <span className="mandi-ticker__price">{item.price}<em>{item.unit}</em></span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
