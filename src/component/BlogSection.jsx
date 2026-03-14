import './BlogSection.css'
import is1 from './image/is1.jpg'
import is2 from '../component/image/is2.jpg'
import is3 from '../component/image/is3.jpg'


const Blogsection = () => {
  return (
     <section className="bo-blog-section">
      <h2 className="bo-section-title">Latest From Our Blog</h2>

      <div className="bo-blog">
        <div className="bo-blog-card">
          <img src={is1} alt="Blog Post 1" className="bo-blog-img" />
          <h3 className="bo-blog-title">Top 5 SEO Strategies for 2024</h3>
          <p className="bo-blog-text">
            Boost your website rankings with these updated SEO strategies
            that drive real results.
          </p>
          <a href="#" className="bo-read-more">Read More →</a>
        </div>

        <div className="bo-blog-card">
          <img src={is2} alt="Blog Post 2" className="bo-blog-img" />
          <h3 className="bo-blog-title">Why Performance Marketing Works</h3>
          <p className="bo-blog-text">
            Discover how performance marketing can scale your business with
            measurable outcomes.
          </p>
          <a href="#" className="bo-read-more">Read More →</a>
        </div>

        <div className="bo-blog-card">
          <img src={is3} alt="Blog Post 3" className="bo-blog-img" />
          <h3 className="bo-blog-title">UI/UX Trends You Should Follow</h3>
          <p className="bo-blog-text">
            Stay ahead with the latest UI/UX design principles that enhance
            user experience.
          </p>
          <a href="#" className="bo-read-more">Read More →</a>
        </div>
      </div>
    </section>
  )
}

export default Blogsection