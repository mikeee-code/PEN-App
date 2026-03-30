import { useState, useMemo } from "react";

const RESOURCES = [
  { id: 1, title: "Foundations of Critical Thinking", author: "Dr. Amara Osei", subject: "Philosophy", grade: "Secondary", price: 34.99, originalPrice: 44.99, cover: "\uD83D\uDCD8", description: "A comprehensive guide to developing analytical and reasoning skills in students aged 13-18.", rating: 4.8, reviews: 124, tag: "Bestseller" },
  { id: 2, title: "Math Mastery Workbook - Grade 6", author: "Prof. Linda Mensah", subject: "Mathematics", grade: "Primary", price: 19.99, originalPrice: null, cover: "\uD83D\uDCD7", description: "Structured exercises covering fractions, decimals, algebra basics and geometry for Grade 6 learners.", rating: 4.6, reviews: 88, tag: "New" },
  { id: 3, title: "The Living Earth: Environmental Science", author: "PEN Editorial Team", subject: "Science", grade: "Secondary", price: 42.00, originalPrice: 55.00, cover: "\uD83C\uDF3F", description: "An inquiry-based environmental science textbook integrating field activities and data analysis.", rating: 4.9, reviews: 212, tag: "Top Rated" },
  { id: 4, title: "African Literature Anthology Vol. II", author: "Edited by K. Asante", subject: "English", grade: "Secondary", price: 28.50, originalPrice: null, cover: "\uD83D\uDCD9", description: "Curated stories, poems and essays from contemporary African authors for classroom discussion.", rating: 4.7, reviews: 67, tag: null },
  { id: 5, title: "Early Childhood Literacy Toolkit", author: "Rose Acheampong", subject: "English", grade: "Primary", price: 15.00, originalPrice: 20.00, cover: "\uD83C\uDFA8", description: "Phonics flashcards, activity sheets and a teacher's guide for learners aged 4-7.", rating: 4.5, reviews: 143, tag: "Sale" },
  { id: 6, title: "History of West Africa: Teacher's Edition", author: "Dr. Kweku Boateng", subject: "History", grade: "Secondary", price: 38.00, originalPrice: null, cover: "\uD83C\uDFDB", description: "Detailed lesson plans, source documents and assessment rubrics for West African history courses.", rating: 4.8, reviews: 55, tag: null },
  { id: 7, title: "STEM for Young Innovators", author: "PEN STEM Unit", subject: "Science", grade: "Primary", price: 24.99, originalPrice: 30.00, cover: "\uD83D\uDD2C", description: "Project-based STEM activities designed to spark curiosity and problem-solving in primary school students.", rating: 4.6, reviews: 99, tag: "Bestseller" },
  { id: 8, title: "Civic Education and Democracy", author: "A. Darko and M. Nkrumah", subject: "Social Studies", grade: "Secondary", price: 22.00, originalPrice: null, cover: "\u2696", description: "A learner-centered civics resource covering rights, governance and community participation.", rating: 4.4, reviews: 41, tag: null },
  { id: 9, title: "French Language Essentials", author: "Isabelle Tano", subject: "Languages", grade: "Primary", price: 18.50, originalPrice: 25.00, cover: "\uD83D\uDDE3", description: "Interactive dialogues, vocabulary builders and pronunciation guides for beginner French learners.", rating: 4.7, reviews: 76, tag: "Sale" },
];

const SUBJECTS = ["All", "Mathematics", "Science", "English", "History", "Philosophy", "Social Studies", "Languages"];
const GRADES = ["All", "Primary", "Secondary"];

const tagColors = {
  Bestseller: { background: "#1B4332", color: "#fff" },
  New: { background: "#D4A843", color: "#1a1a1a" },
  "Top Rated": { background: "#7C3AED", color: "#fff" },
  Sale: { background: "#DC2626", color: "#fff" },
};

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #FAF7F0; color: #1C1C1C; }
  .pen-app { min-height: 100vh; background: #FAF7F0; }

  .header { background: #1B4332; padding: 0 2rem; display: flex; align-items: center; justify-content: space-between; height: 64px; position: sticky; top: 0; z-index: 100; box-shadow: 0 2px 12px rgba(0,0,0,0.18); }
  .header-logo { display: flex; align-items: center; gap: 10px; }
  .logo-mark { width: 36px; height: 36px; background: #D4A843; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: 'Playfair Display', serif; font-weight: 900; color: #1B4332; font-size: 1.1rem; }
  .logo-text { font-family: 'Playfair Display', serif; color: #FAF7F0; font-size: 1.05rem; font-weight: 700; }
  .logo-sub { font-family: 'DM Sans', sans-serif; color: #86BFAA; font-size: 0.72rem; font-weight: 300; letter-spacing: 0.12em; text-transform: uppercase; display: block; margin-top: -2px; }
  .cart-btn { background: #D4A843; border: none; border-radius: 8px; padding: 8px 18px; display: flex; align-items: center; gap: 8px; cursor: pointer; font-family: 'DM Sans', sans-serif; font-weight: 500; font-size: 0.9rem; color: #1B1B1B; transition: background 0.2s; }
  .cart-btn:hover { background: #E8BF5A; }
  .cart-badge { background: #1B4332; color: #fff; border-radius: 50%; width: 20px; height: 20px; font-size: 0.72rem; display: flex; align-items: center; justify-content: center; font-weight: 700; }

  .hero { background: linear-gradient(135deg, #1B4332 0%, #2D6A4F 60%, #40916C 100%); padding: 4rem 2rem 3.5rem; text-align: center; }
  .hero-tag { display: inline-block; background: rgba(212,168,67,0.2); border: 1px solid #D4A843; color: #D4A843; font-size: 0.75rem; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; padding: 4px 14px; border-radius: 20px; margin-bottom: 1.2rem; font-family: 'DM Sans', sans-serif; }
  .hero h1 { font-family: 'Playfair Display', serif; color: #FAF7F0; font-size: clamp(2rem, 5vw, 3.2rem); font-weight: 900; line-height: 1.15; max-width: 640px; margin: 0 auto 1rem; }
  .hero h1 em { font-style: italic; color: #D4A843; }
  .hero-motto { font-family: 'Playfair Display', serif; font-size: 1.12rem; font-style: italic; color: #D4A843; margin: 0 auto 0.8rem; max-width: 500px; }
  .hero-desc { color: #B7D9CB; font-family: 'Lora', serif; font-size: 1rem; max-width: 500px; margin: 0 auto 2rem; line-height: 1.7; }
  .hero-stats { display: flex; gap: 2.5rem; justify-content: center; flex-wrap: wrap; }
  .stat-num { font-family: 'Playfair Display', serif; font-size: 1.8rem; font-weight: 700; color: #D4A843; }
  .stat-label { font-size: 0.78rem; color: #86BFAA; text-transform: uppercase; letter-spacing: 0.1em; margin-top: 2px; }

  .controls { background: #fff; border-bottom: 1px solid #E8E0D5; padding: 1.2rem 2rem; display: flex; gap: 1rem; flex-wrap: wrap; align-items: center; position: sticky; top: 64px; z-index: 90; box-shadow: 0 1px 4px rgba(0,0,0,0.04); }
  .search-wrap { flex: 1; min-width: 220px; position: relative; }
  .search-wrap input { width: 100%; padding: 9px 14px 9px 14px; border: 1.5px solid #D5CEC5; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 0.92rem; background: #FAF7F0; color: #1C1C1C; outline: none; transition: border 0.2s; }
  .search-wrap input:focus { border-color: #2D6A4F; }
  .filter-select { padding: 9px 14px; border: 1.5px solid #D5CEC5; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 0.88rem; background: #FAF7F0; color: #1C1C1C; outline: none; cursor: pointer; }
  .filter-select:focus { border-color: #2D6A4F; }
  .results-count { font-size: 0.83rem; color: #888; margin-left: auto; white-space: nowrap; align-self: center; }

  .grid-section { padding: 2rem; max-width: 1280px; margin: 0 auto; }
  .resource-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 1.5rem; }
  .empty { text-align: center; padding: 4rem; color: #999; font-family: 'Lora', serif; font-style: italic; font-size: 1.05rem; }

  .card { background: #fff; border-radius: 14px; overflow: hidden; border: 1px solid #EDE8E0; transition: transform 0.22s, box-shadow 0.22s; display: flex; flex-direction: column; }
  .card:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(27,67,50,0.12); }
  .card-cover { background: linear-gradient(135deg, #F0EBE0, #E0D8CA); height: 148px; display: flex; align-items: center; justify-content: center; font-size: 3.6rem; position: relative; }
  .card-tag { position: absolute; top: 10px; left: 10px; padding: 3px 10px; border-radius: 5px; font-size: 0.7rem; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; font-family: 'DM Sans', sans-serif; }
  .card-body { padding: 1.1rem 1.2rem 0.9rem; flex: 1; display: flex; flex-direction: column; gap: 0.35rem; }
  .card-subject { font-size: 0.72rem; font-weight: 500; color: #2D6A4F; text-transform: uppercase; letter-spacing: 0.1em; font-family: 'DM Sans', sans-serif; }
  .card-title { font-family: 'Playfair Display', serif; font-size: 1.02rem; font-weight: 700; color: #1C1C1C; line-height: 1.35; }
  .card-author { font-size: 0.82rem; color: #888; font-family: 'Lora', serif; font-style: italic; }
  .card-desc { font-size: 0.82rem; color: #555; line-height: 1.6; margin-top: 2px; flex: 1; }
  .card-grade { display: inline-block; background: #F0EBE0; color: #6B5B45; font-size: 0.7rem; padding: 2px 9px; border-radius: 4px; font-family: 'DM Sans', sans-serif; margin-top: 4px; font-weight: 500; }
  .card-footer { padding: 0.75rem 1.2rem 1.1rem; border-top: 1px solid #F0EBE0; display: flex; align-items: center; justify-content: space-between; }
  .price-wrap { display: flex; flex-direction: column; }
  .price { font-family: 'Playfair Display', serif; font-size: 1.25rem; font-weight: 700; color: #1B4332; }
  .price-orig { font-size: 0.78rem; color: #bbb; text-decoration: line-through; font-family: 'DM Sans', sans-serif; }
  .rating { font-size: 0.78rem; color: #D4A843; font-weight: 500; display: flex; align-items: center; gap: 3px; }
  .rating span { color: #888; font-weight: 400; }
  .add-btn { background: #1B4332; color: #FAF7F0; border: none; border-radius: 8px; padding: 8px 16px; font-family: 'DM Sans', sans-serif; font-size: 0.85rem; font-weight: 500; cursor: pointer; transition: background 0.2s; white-space: nowrap; }
  .add-btn:hover { background: #2D6A4F; }

  .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 200; }
  .cart-drawer { position: fixed; top: 0; right: 0; height: 100%; width: min(420px, 100vw); background: #FAF7F0; z-index: 201; display: flex; flex-direction: column; box-shadow: -6px 0 30px rgba(0,0,0,0.15); }
  .drawer-header { padding: 1.3rem 1.5rem; background: #1B4332; display: flex; align-items: center; justify-content: space-between; }
  .drawer-title { font-family: 'Playfair Display', serif; color: #FAF7F0; font-size: 1.2rem; font-weight: 700; }
  .close-btn { background: none; border: none; color: #86BFAA; font-size: 1.4rem; cursor: pointer; line-height: 1; padding: 4px; }
  .close-btn:hover { color: #FAF7F0; }
  .cart-items { flex: 1; overflow-y: auto; padding: 1rem 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
  .cart-empty { text-align: center; padding: 3rem 1rem; color: #aaa; font-family: 'Lora', serif; font-style: italic; }
  .cart-item { background: #fff; border-radius: 10px; padding: 0.9rem 1rem; display: flex; gap: 0.9rem; border: 1px solid #EDE8E0; align-items: flex-start; }
  .ci-cover { font-size: 1.8rem; line-height: 1; width: 36px; text-align: center; }
  .ci-info { flex: 1; }
  .ci-title { font-family: 'Playfair Display', serif; font-size: 0.92rem; font-weight: 700; color: #1C1C1C; line-height: 1.3; }
  .ci-author { font-size: 0.75rem; color: #999; font-style: italic; font-family: 'Lora', serif; }
  .ci-price { font-size: 0.9rem; font-weight: 600; color: #1B4332; margin-top: 4px; font-family: 'DM Sans', sans-serif; }
  .ci-controls { display: flex; align-items: center; gap: 6px; margin-top: 8px; }
  .qty-btn { background: #F0EBE0; border: none; width: 24px; height: 24px; border-radius: 4px; cursor: pointer; font-size: 1rem; display: flex; align-items: center; justify-content: center; color: #444; }
  .qty-btn:hover { background: #E0D8CA; }
  .qty-num { font-size: 0.85rem; font-weight: 600; min-width: 20px; text-align: center; }
  .ci-remove { background: none; border: none; color: #ccc; cursor: pointer; font-size: 0.85rem; margin-left: 4px; padding: 2px; }
  .ci-remove:hover { color: #DC2626; }
  .cart-footer { padding: 1.2rem 1.5rem; border-top: 1px solid #EDE8E0; background: #fff; }
  .cart-total { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
  .cart-total-label { font-family: 'DM Sans', sans-serif; font-size: 0.9rem; color: #666; }
  .cart-total-amount { font-family: 'Playfair Display', serif; font-size: 1.5rem; font-weight: 700; color: #1B4332; }
  .checkout-btn { width: 100%; background: #D4A843; color: #1B1B1B; border: none; border-radius: 10px; padding: 13px; font-family: 'DM Sans', sans-serif; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.2s; }
  .checkout-btn:hover { background: #E8BF5A; }

  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 300; display: flex; align-items: center; justify-content: center; padding: 1rem; }
  .modal { background: #FAF7F0; border-radius: 16px; width: min(500px, 100%); padding: 2rem; max-height: 90vh; overflow-y: auto; }
  .modal-head { margin-bottom: 1.5rem; }
  .modal-head h2 { font-family: 'Playfair Display', serif; font-size: 1.5rem; font-weight: 700; color: #1B4332; }
  .modal-head p { font-size: 0.85rem; color: #888; margin-top: 4px; font-family: 'Lora', serif; font-style: italic; }
  .form-group { margin-bottom: 1rem; }
  .form-label { display: block; font-size: 0.82rem; font-weight: 500; color: #444; margin-bottom: 5px; font-family: 'DM Sans', sans-serif; }
  .form-input { width: 100%; padding: 10px 14px; border: 1.5px solid #D5CEC5; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 0.92rem; background: #fff; color: #1C1C1C; outline: none; transition: border 0.2s; }
  .form-input:focus { border-color: #2D6A4F; }
  .form-error { color: #DC2626; font-size: 0.8rem; margin: 0.5rem 0; font-family: 'DM Sans', sans-serif; }
  .payment-opts { display: flex; gap: 0.75rem; margin-top: 0.3rem; }
  .pay-opt { flex: 1; border: 1.5px solid #D5CEC5; border-radius: 8px; padding: 10px; text-align: center; cursor: pointer; transition: all 0.2s; font-family: 'DM Sans', sans-serif; font-size: 0.85rem; color: #555; }
  .pay-opt.active { border-color: #1B4332; background: #E8F4EF; color: #1B4332; font-weight: 600; }
  .order-summary { background: #fff; border-radius: 10px; border: 1px solid #EDE8E0; padding: 1rem; margin: 1.2rem 0; }
  .order-row { display: flex; justify-content: space-between; font-size: 0.83rem; color: #555; padding: 3px 0; font-family: 'DM Sans', sans-serif; }
  .order-row.total { font-weight: 700; color: #1B4332; font-size: 0.95rem; border-top: 1px solid #EDE8E0; margin-top: 6px; padding-top: 8px; }
  .place-btn { width: 100%; background: #1B4332; color: #FAF7F0; border: none; border-radius: 10px; padding: 13px; font-family: 'DM Sans', sans-serif; font-size: 1rem; font-weight: 600; cursor: pointer; margin-top: 0.5rem; transition: background 0.2s; }
  .place-btn:hover { background: #2D6A4F; }
  .cancel-link { text-align: center; margin-top: 0.8rem; font-size: 0.82rem; color: #aaa; cursor: pointer; font-family: 'DM Sans', sans-serif; }
  .cancel-link:hover { color: #DC2626; }

  .success-modal { text-align: center; padding: 1rem; }
  .success-icon { font-size: 3.5rem; margin-bottom: 1rem; }
  .success-modal h2 { font-family: 'Playfair Display', serif; font-size: 1.6rem; font-weight: 700; color: #1B4332; margin-bottom: 0.5rem; }
  .success-modal p { color: #666; font-family: 'Lora', serif; font-style: italic; line-height: 1.7; margin-bottom: 1.5rem; }
  .done-btn { background: #1B4332; color: #FAF7F0; border: none; border-radius: 10px; padding: 12px 32px; font-family: 'DM Sans', sans-serif; font-size: 0.95rem; font-weight: 600; cursor: pointer; }

  .footer { background: #1B4332; color: #86BFAA; text-align: center; padding: 2rem; font-size: 0.82rem; font-family: 'Lora', serif; font-style: italic; margin-top: 3rem; }
  .footer strong { color: #D4A843; font-style: normal; }
`;

export default function App() {
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("All");
  const [grade, setGrade] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", school: "", payment: "card" });
  const [formError, setFormError] = useState("");

  const filtered = useMemo(() => {
    let list = RESOURCES.filter(r => {
      const matchSearch =
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.author.toLowerCase().includes(search.toLowerCase()) ||
        r.subject.toLowerCase().includes(search.toLowerCase());
      const matchSubject = subject === "All" || r.subject === subject;
      const matchGrade = grade === "All" || r.grade === grade;
      return matchSearch && matchSubject && matchGrade;
    });
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, subject, grade, sortBy]);

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(c => c.id === item.id);
      if (exists) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(c => c.id !== id));
  const updateQty = (id, delta) =>
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c));

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  const handleCheckout = () => {
    if (!form.name || !form.email || !form.school) {
      setFormError("Please fill in all required fields.");
      return;
    }
    setFormError("");
    setOrderDone(true);
    setCart([]);
  };

  return (
    <>
      <style>{css}</style>
      <div className="pen-app">

        <header className="header">
          <div className="header-logo">
            <div className="logo-mark">P</div>
            <div>
              <div className="logo-text">PEN Hands-on Materials</div>
              <span className="logo-sub">Practical Education Network</span>
            </div>
          </div>
          <button className="cart-btn" onClick={() => setCartOpen(true)}>
            Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </header>

        <section className="hero">
          <div className="hero-tag">Hands-on Learning Resources</div>
          <h1>Quality Materials for <em>Inspired</em> Teaching</h1>
          <p className="hero-motto">Enabling Every African Child to Learn by Doing</p>
          <p className="hero-desc">Discover textbooks, workbooks and toolkits carefully curated by the Practical Education Network for educators who make a difference.</p>
          <div className="hero-stats">
            <div className="stat"><div className="stat-num">9+</div><div className="stat-label">Resources</div></div>
            <div className="stat"><div className="stat-num">6</div><div className="stat-label">Subjects</div></div>
            <div className="stat"><div className="stat-num">4.7</div><div className="stat-label">Avg. Rating</div></div>
          </div>
        </section>

        <div className="controls">
          <div className="search-wrap">
            <input
              placeholder="Search by title, author or subject..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select className="filter-select" value={subject} onChange={e => setSubject(e.target.value)}>
            {SUBJECTS.map(s => <option key={s}>{s}</option>)}
          </select>
          <select className="filter-select" value={grade} onChange={e => setGrade(e.target.value)}>
            {GRADES.map(g => <option key={g}>{g}</option>)}
          </select>
          <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
          <span className="results-count">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
        </div>

        <div className="grid-section">
          {filtered.length === 0 ? (
            <div className="empty">No resources found. Try adjusting the filters.</div>
          ) : (
            <div className="resource-grid">
              {filtered.map(r => (
                <div className="card" key={r.id}>
                  <div className="card-cover">
                    {r.tag && <span className="card-tag" style={tagColors[r.tag]}>{r.tag}</span>}
                    {r.cover}
                  </div>
                  <div className="card-body">
                    <div className="card-subject">{r.subject}</div>
                    <div className="card-title">{r.title}</div>
                    <div className="card-author">{r.author}</div>
                    <div className="card-desc">{r.description}</div>
                    <div><span className="card-grade">{r.grade}</span></div>
                  </div>
                  <div className="card-footer">
                    <div className="price-wrap">
                      <span className="price">GH&#8373; {r.price.toFixed(2)}</span>
                      {r.originalPrice && <span className="price-orig">GH&#8373; {r.originalPrice.toFixed(2)}</span>}
                      <div className="rating">&#9733; {r.rating} <span>({r.reviews})</span></div>
                    </div>
                    <button className="add-btn" onClick={() => addToCart(r)}>+ Add</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <footer className="footer">
          &copy; 2025 <strong>Practical Education Network</strong> &mdash; Enabling Every African Child to Learn by Doing.
        </footer>
      </div>

      {cartOpen && (
        <>
          <div className="overlay" onClick={() => setCartOpen(false)} />
          <div className="cart-drawer">
            <div className="drawer-header">
              <div className="drawer-title">Your Cart {cartCount > 0 && `(${cartCount})`}</div>
              <button className="close-btn" onClick={() => setCartOpen(false)}>&times;</button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="cart-empty">Your cart is empty. Browse resources and add some!</div>
              ) : (
                cart.map(c => (
                  <div className="cart-item" key={c.id}>
                    <div className="ci-cover">{c.cover}</div>
                    <div className="ci-info">
                      <div className="ci-title">{c.title}</div>
                      <div className="ci-author">{c.author}</div>
                      <div className="ci-price">GH&#8373; {(c.price * c.qty).toFixed(2)}</div>
                      <div className="ci-controls">
                        <button className="qty-btn" onClick={() => updateQty(c.id, -1)}>-</button>
                        <span className="qty-num">{c.qty}</span>
                        <button className="qty-btn" onClick={() => updateQty(c.id, 1)}>+</button>
                        <button className="ci-remove" onClick={() => removeFromCart(c.id)}>x</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span className="cart-total-label">Total</span>
                  <span className="cart-total-amount">GH&#8373; {total.toFixed(2)}</span>
                </div>
                <button className="checkout-btn" onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {checkoutOpen && (
        <div className="modal-overlay">
          <div className="modal">
            {orderDone ? (
              <div className="success-modal">
                <div className="success-icon">&#127881;</div>
                <h2>Order Confirmed!</h2>
                <p>Thank you, {form.name}! Your resources are on their way. A confirmation will be sent to <strong>{form.email}</strong>.</p>
                <button className="done-btn" onClick={() => {
                  setCheckoutOpen(false);
                  setOrderDone(false);
                  setForm({ name: "", email: "", school: "", payment: "card" });
                }}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="modal-head">
                  <h2>Checkout</h2>
                  <p>Complete your order from PEN Hands-on Materials</p>
                </div>
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input className="form-input" placeholder="e.g. Abena Mensah" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input className="form-input" type="email" placeholder="e.g. abena@school.edu.gh" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">School / Institution *</label>
                  <input className="form-input" placeholder="e.g. Accra Academy" value={form.school} onChange={e => setForm(f => ({ ...f, school: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Payment Method</label>
                  <div className="payment-opts">
                    {["card", "mobilemoney", "invoice"].map(p => (
                      <div key={p} className={"pay-opt" + (form.payment === p ? " active" : "")} onClick={() => setForm(f => ({ ...f, payment: p }))}>
                        {p === "card" && "Card"}
                        {p === "mobilemoney" && "Mobile Money"}
                        {p === "invoice" && "Invoice"}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="order-summary">
                  {cart.map(c => (
                    <div className="order-row" key={c.id}>
                      <span>{c.title} x{c.qty}</span>
                      <span>GH&#8373; {(c.price * c.qty).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="order-row total">
                    <span>Total</span>
                    <span>GH&#8373; {total.toFixed(2)}</span>
                  </div>
                </div>
                {formError && <div className="form-error">{formError}</div>}
                <button className="place-btn" onClick={handleCheckout}>Place Order</button>
                <div className="cancel-link" onClick={() => setCheckoutOpen(false)}>Back to cart</div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
