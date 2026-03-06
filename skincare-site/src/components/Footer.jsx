import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
  <div className="footer-subscribe">
    <h3>Subscribe to our <strong>Newsletter</strong></h3>
    <p>Be the first to know about our new products & exclusive offers.</p>
    <div className="subscribe-form">
      <input type="email" placeholder="Email" />
      <button>Subscribe</button>
    </div>
  </div>

  <div className="footer-social">
    <span>Let's connect</span>
    <div className="social-icons">
      <a href="#">FB</a>
      <a href="#">IG</a>
      <a href="#">TikTok</a>
    </div>
  </div>

  <div className="footer-links">
    <div>
      <h4>Shop</h4>
      <ul>
        <li>About Us</li>
        <li>Profile</li>
        <li>Shop</li>
        <li>Orders</li>
      </ul>
    </div>
    <div>
      <h4>Help</h4>
      <ul>
        <li>Privacy Policy</li>
        <li>Shipping Policy</li>
        <li>Return Policy</li>
        <li>Contact</li>
      </ul>
    </div>
    <div>
      <h4>Links</h4>
      <ul>
        <li>Home</li>
        <li>About Us</li>
        <li>Collections</li>
        <li>Track Order</li>
      </ul>
    </div>
  </div>

  <div className="footer-copy">
    <p>Copyright © Organic Lab. Developed by Your Zoha Javed</p>
  </div>
</footer>

  );
}
