import "./Testimonials.css"

const Testimonials = () => {
    return(
       <section className="bo-testimonials-section">
      <h2 className="bo-section-title">What Our Clients Say</h2>

      <div className="bo-testimonials-grid">
        <div className="bo-testimonial-card">
          <p className="bo-testimonial-text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Debitis dolores eum, possimus recusandae soluta mollitia doloribus beatae,
            culpa neque alias, maxime at non sint molestias laborum harum.
          </p>
          <h4 className="bo-client-name">Ajit Kumar</h4>
          <span className="bo-client-role">Founder, AK Enterprises</span>
        </div>

        <div className="bo-testimonial-card">
          <p className="bo-testimonial-text">
           Lorem ipsum dolor sit amet consectetur adipisicing elit. 
           Fugiat amet doloribus quia itaque ea dolores qui expedita nemo,
           natus hic earum maxime voluptate sequi harum delectus suscipit at, vero ab  amet harum.
          </p>
          <h4 className="bo-client-name">Rikhia Yadav</h4>
          <span className="bo-client-role">CEO, RY Store</span>
        </div>

        <div className="bo-testimonial-card">
          <p className="bo-testimonial-text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Qui dolorem inventore rerum obcaecati animi quam cum quod
            id impedit sit ipsum perferendis praesentium sint dolor, consectetur ipsam fugiat amet harum.
          </p>
          <h4 className="bo-client-name">Abhay Verma</h4>
          <span className="bo-client-role">Director, Verma Electronics</span>
        </div>
      </div>
    </section>
    )
}
export default Testimonials;