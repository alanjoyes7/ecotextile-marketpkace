import { useState } from 'react';
import './MarketplaceDemo.css';

const listings = [
  { id: 'canvas', name: 'Unbleached cotton canvas', material: 'Cotton', use: 'Reusable', kg: 12, perKg: 180, color: '#ccb98d', seller: 'Sample print studio' },
  { id: 'denim', name: 'Indigo denim offcuts', material: 'Denim', use: 'Recyclable', kg: 8, perKg: 130, color: '#355679', seller: 'Sample sewing workshop' },
  { id: 'linen', name: 'Sage linen remnants', material: 'Linen', use: 'Reusable', kg: 5, perKg: 220, color: '#9ba77e', seller: 'Sample upholstery studio' },
  { id: 'poly', name: 'Brick polyester roll ends', material: 'Polyester', use: 'Recyclable', kg: 20, perKg: 85, color: '#ad684f', seller: 'Sample textile supplier' },
];
const storageKey = 'ecotextile-shortlist-v1';
const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

function storedShortlist() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(stored) ? listings.filter(listing => stored.includes(listing.id)).map(listing => listing.id) : [];
  } catch {
    return [];
  }
}

export default function MarketplaceDemo() {
  const [query, setQuery] = useState('');
  const [use, setUse] = useState('');
  const [shortlist, setShortlist] = useState(storedShortlist);
  const shown = listings.filter(listing =>
    (!use || listing.use === use) &&
    `${listing.name} ${listing.material}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  const comparison = listings.filter(listing => shortlist.includes(listing.id));

  function toggle(id) {
    const next = shortlist.includes(id) ? shortlist.filter(item => item !== id) : [...shortlist, id];
    setShortlist(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch {}
  }

  return (
    <main className="textile-demo">
      <header>
        <span className="market-name">EcoTextile Marketplace</span>
        <h1>Find a second use for surplus fabric</h1>
        <p>Compare fictional textile lots by weight, reuse category, and estimated cost. Your shortlist stays in this browser.</p>
        <a href="/account/">Log in or sign up</a>
      </header>
      <div className="market-filters">
        <label>Search materials<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
        <label>Material use<select value={use} onChange={event => setUse(event.target.value)}>
          <option value="">All categories</option>
          <option>Reusable</option>
          <option>Recyclable</option>
        </select></label>
      </div>
      <div className="market-listings">
        {shown.map(listing => (
          <article key={listing.id}>
            <div className="material-color" style={{ '--fabric-color': listing.color }} />
            <div className="lot">
              <p>{listing.material} · {listing.use}</p>
              <h2>{listing.name}</h2>
              <p>{listing.seller} · {listing.kg} kg</p>
              <strong>{money.format(listing.perKg)} per kg</strong>
              <button type="button" aria-pressed={shortlist.includes(listing.id)} onClick={() => toggle(listing.id)}>
                {shortlist.includes(listing.id) ? 'Remove from shortlist' : 'Add to shortlist'}
              </button>
            </div>
          </article>
        ))}
        {shown.length === 0 && <p role="status">No materials match these filters.</p>}
      </div>
      <section className="market-shortlist" aria-labelledby="comparison-heading">
        <h2 id="comparison-heading">Compare your shortlist</h2>
        {comparison.length === 0 ? <p>Add a lot to see its estimated total.</p> :
          <div className="market-table">
            <table><thead><tr><th scope="col">Material lot</th><th scope="col">Weight</th><th scope="col">Estimated total</th></tr></thead>
              <tbody>{comparison.map(listing => (
                <tr key={listing.id}><th scope="row">{listing.name}</th><td>{listing.kg} kg</td><td>{money.format(listing.kg * listing.perKg)}</td></tr>
              ))}</tbody>
            </table>
          </div>}
      </section>
    </main>
  );
}
