const shop = "https://aadaialankara.com";
export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="footer-top">
        <h2>
          Woven with heritage.
          <br />
          Draped for <em>today.</em>
        </h2>
      </div>
      <div className="footer-grid">
        <div>
          <h5>The edit</h5>
          <a href="#look">Try the Look</a>
          <a href="#rack">The Rack</a>
          <a href="#bridal">The Saree Collection</a>
        </div>
        <div>
          <h5>Aadai Alankara</h5>
          <a href={shop}>Visit the store ↗</a>
          <a href={`${shop}/pages/about-us`}>Our story</a>
          <a href={`${shop}/pages/contact`}>Contact</a>
        </div>
        <div>
          <h5>Customer care</h5>
          <a href={`${shop}/pages/shipping-policy`}>Shipping</a>
          <a href={`${shop}/pages/refund-cancellation-policy`}>
            Returns & cancellations
          </a>
          <a href="mailto:aadaialankara@gmail.com">aadaialankara@gmail.com</a>
        </div>
      </div>
      <div className="footer-base">
        Aadai Alankara · Photography from the official store. Current pricing,
        sizes and checkout are available on each product page.
      </div>
    </footer>
  );
}
