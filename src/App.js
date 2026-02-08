import React, { useState } from 'react';
import './style.css';

const initialImages = [
  {
    id: 1,
    url: "https://picsum.photos/seed/temple1/800/500",
    title: "Abstract Architectural Design",
    desc: "A modern abstract pattern inspired by architectural symmetry."
  },
  {
    id: 2,
    url: "https://picsum.photos/seed/temple2/800/500",
    title: "Misty Forest Landscape",
    desc: "A serene forest scene surrounded by mist and tall trees."
  },
  {
    id: 3,
    url: "https://picsum.photos/seed/coast1/800/500",
    title: "Bridge Through the Mountains",
    desc: "A scenic bridge connecting landscapes across a deep valley."
  },
  {
    id: 4,
    url: "https://picsum.photos/seed/sunrise1/800/500",
    title: "Mountain Peak in the Clouds",
    desc: "A dramatic mountain landscape covered in mist and clouds."
  },
  {
    id: 5,
    url: "https://picsum.photos/seed/hills1/800/500",
    title: "Rocky Cliff Formation",
    desc: "Natural rock formations shaped by time and weather."
  },
  {
    id: 6,
    url: "https://picsum.photos/seed/dance1/800/500",
    title: "Urban Skyscraper View",
    desc: "A towering skyscraper representing modern city architecture."
  }
];

const branches = [
  { id: 1, name: "Chennai Main Hub", area: "Mylapore", phone: "044-24640000" },
  { id: 2, name: "Madurai Gallery", area: "Temple Road", phone: "0452-2330000" },
  { id: 3, name: "Coimbatore Center", area: "Gandhipuram", phone: "0422-2550000" }
];

const ImageCard = ({ img }) => {
  const [isLiked, setIsLiked] = useState(false);

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = "https://via.placeholder.com/800x500?text=Heritage+View";
  };

  return (
    <div className="heritage-card">
      <img
        src={img.url}
        alt={img.title}
        className="heritage-img"
        loading="lazy"
        onError={handleImageError}
      />
      <div className="card-info">
        <h3>{img.title}</h3>
        <p>{img.desc}</p>
        <button
          className={isLiked ? "traditional-btn liked" : "traditional-btn"}
          onClick={() => setIsLiked(!isLiked)}
        >
          {isLiked ? "❤️ Loved" : "🤍 Like"}
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [page, setPage] = useState('home');
  const [rating, setRating] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [userName, setUserName] = useState('');
  const [comment, setComment] = useState('');

  const submitReview = () => {
    if (rating === 0 || userName.trim() === '' || comment.trim() === '') {
      alert("Please fill all fields");
      return;
    }

    const newReview = {
      id: Date.now(),
      name: userName,
      rating,
      comment,
      time: new Date().toLocaleString()
    };

    setReviews([newReview, ...reviews]);
    setUserName('');
    setComment('');
    setRating(0);
  };

  return (
    <div className="app-wrapper">
      <header className="temple-header">
        <div className="logo">TAMILAGAM</div>
        <nav className="main-nav">
          <button onClick={() => setPage('home')}>Home</button>
          <button onClick={() => setPage('branches')}>Branches</button>
          <button onClick={() => setPage('reviews')}>Reviews</button>
          <button onClick={() => setPage('contact')}>Contact</button>
        </nav>
      </header>

      {page === 'home' && (
        <main>
          <section className="hero-section">
            <h1>Vanakkam</h1>
            <p>Exploring the Soul of South India</p>
          </section>

          <div className="gallery-grid">
            {initialImages.map(img => (
              <ImageCard key={img.id} img={img} />
            ))}
          </div>
        </main>
      )}

      {page === 'branches' && (
        <section className="view-container">
          <h2>Our Nearest Branches</h2>
          <div className="branch-grid">
            {branches.map(b => (
              <div key={b.id} className="branch-card">
                <h3>{b.name}</h3>
                <p>Location: {b.area}</p>
                <p>Contact: {b.phone}</p>
                <button className="gold-btn">Visit Branch</button>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === 'reviews' && (
        <section className="view-container">
          <h2>Visitor Reviews</h2>

          <div className="star-rating">
            {[1, 2, 3, 4, 5].map(star => (
              <span
                key={star}
                className={rating >= star ? "star active" : "star"}
                onClick={() => setRating(star)}
              >
                ★
              </span>
            ))}
            <p>Your Rating: {rating || "Not selected"}</p>
          </div>

          <div className="review-form">
            <input
              type="text"
              placeholder="Your Name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
            <textarea
              placeholder="Write your experience"
              rows="4"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button onClick={submitReview}>Submit Review</button>
          </div>

          {reviews.length > 0 && (
            <p className="avg-rating">
              Average Rating {(reviews.reduce((a, b) => a + b.rating, 0) / reviews.length).toFixed(1)} / 5
            </p>
          )}

          <div className="review-list">
            {reviews.length === 0 && <p>No reviews yet</p>}
            {reviews.map(r => (
              <div key={r.id} className="review-card">
                <h4>{r.name}</h4>
                <p className="review-stars">{'★'.repeat(r.rating)}</p>
                <p>{r.comment}</p>
                <small>{r.time}</small>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === 'contact' && (
        <section className="view-container">
          <h2>Contact Us</h2>
          <form className="heritage-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Message" rows="5"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </section>
      )}

      <footer className="heritage-footer">
        <p>© 2026 Tamil Nadu Heritage Gallery. Long Live Tamil.</p>
      </footer>
    </div>
  );
}
