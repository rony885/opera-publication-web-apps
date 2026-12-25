import React, { useEffect } from "react";
import styled from "styled-components";
import { Link, useParams } from "react-router-dom";

// import blogArray from "../../../src/DataJS/blog.js";
import { useApiContext } from "../../context/ApiContext.jsx";

const BlogDetails = () => {
  // data fetching
  // const [blogDetails, setBlogDetails] = useState([]);
  const { blog: blogs, fetchBlog } = useApiContext();
  const { id } = useParams();

  useEffect(() => {
    fetchBlog();
  }, [fetchBlog]);

  const findBlogDetails = blogs.find(
    (blogItem) => blogItem.id === parseInt(id),
  );

  // useEffect(() => {
  //   setBlogDetails(blogArray);
  // }, []);

  // const findBlogDetails = blogDetails.find(
  //   (blogItem) => blogItem.id === parseInt(id),
  // );

  return (
    <Wrapper>
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/bg/breadcumb-bg.png')",
          padding: "30px 0",
        }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title fs-4 fw-normal">ব্লগের বিস্তারিত</h1>
            <div className="breadcumb-menu-wrap fw-normal">
              <div className="breadcumb-menu">
                <span>
                  <Link className="fw-normal" to="/">
                    হোম
                  </Link>
                </span>
                <span className="fw-normal" style={{ color: "#FF3333" }}>
                  ব্লগের বিস্তারিত
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="vs-blog-wrapper blog-details space-top space-extra-bottom">
        <div className="container">
          <div className="row">
            {/* <div className="col-xl-8 col-lg-7"> */}
            <div className="col-xl-12 col-lg-12">
              <div className="vs-blog blog-single">
                <div
                  className="blog-img wow animate__fadeInUp"
                  data-wow-delay="0.30s"
                >
                  <img
                    src={findBlogDetails && findBlogDetails.image}
                    alt="blog Imagee"
                  />
                  <div className="blog-tag py-2">
                    {findBlogDetails && findBlogDetails.author}
                  </div>
                  <div className="blog-meta fw-normal">
                    <Link to="/blog">
                      <i className="fas fa-calendar-alt"></i>
                      {/* {findBlogDetails && findBlogDetails.date} */}
                      {findBlogDetails && findBlogDetails.pub_date}
                    </Link>
                    <Link to="/blog">
                      <i className="fas fa-comments"></i> (
                      {findBlogDetails?.comments ?? 0}) Comment
                    </Link>
                    <Link to="/blog">
                      <i className="fas fa-eye"></i>(
                      {findBlogDetails?.views ?? 0}) View
                    </Link>
                  </div>
                </div>
                <div
                  className="blog-content wow animate__fadeInUp fw-normal"
                  data-wow-delay="0.50s"
                >
                  <h2
                    className="blog-title fw-normal"
                    style={{ marginTop: "32px" }}
                  >
                    {findBlogDetails && findBlogDetails.title}
                  </h2>
                  {/* <p className="blog-text">
                    {findBlogDetails && findBlogDetails.description}
                  </p>
                  <p className="blog-text mb-30">
                    {findBlogDetails && findBlogDetails.description}
                  </p> */}
                  <p
                    className="blog-text atma-regular fw-normal fs-5"
                    style={{ textAlign: "justify" }}
                  >
                    {/* Improve your JavaScript skills with these useful tips and
                    tricks that can make your code cleaner and more efficient. */}
                    {findBlogDetails && findBlogDetails.description}
                  </p>
                  <p className="blog-text mb-30 tiro-bangla-regular-italic fw-normal fs-5">
                    {/* Scalability is key in modern apps. Learn strategies and
                    architecture patterns to build scalable systems. */}
                    {/* {findBlogDetails && findBlogDetails.description[1]} */}
                  </p>
                  <p className="blog-text mb-30 iphone-bangla fw-normal fs-5">
                    {/* Understand the difference between frontend and backend
                    development and how they work together. */}
                    {/* {findBlogDetails && findBlogDetails.description[2]} */}
                  </p>

                  {/* <div
                    className="vs-comment-form wow animate__fadeInUp"
                    data-wow-delay="0.80s"
                  >
                    <div id="respond" className="comment-respond mb-0">
                      <div className="form-title">
                        <h3 className="blog-inner-title title-shep">Comment</h3>
                      </div>
                      <div className="form-inner">
                        <div className="row gx-30">
                          <div className="col-md-6 form-group">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Complete Name"
                            />
                          </div>
                          <div className="col-md-6 form-group">
                            <input
                              type="email"
                              className="form-control"
                              placeholder="Your Email"
                            />
                          </div>
                          <div className="col-12 form-group">
                            <textarea
                              className="form-control"
                              placeholder="Comment"
                            ></textarea>
                          </div>
                          <div className="col-12">
                            <div className="custom-checkbox notice">
                              <input
                                id="wp-comment-cookies-consent"
                                name="wp-comment-cookies-consent"
                                type="checkbox"
                                defaultValue="yes"
                              />
                              <label htmlFor="wp-comment-cookies-consent">
                                Save my name, email, and website in this browser
                                for the next time I comment.
                              </label>
                            </div>
                          </div>
                          <div className="col-12 form-group mb-0">
                            <button className="vs-btn">Submit A Comment</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  @media (min-width: 1200px) {
    .blog-single .blog-img img {
      height: 600px;
      object-fit: cover;
      width: 100%;
    }
  }
`;

export default BlogDetails;
