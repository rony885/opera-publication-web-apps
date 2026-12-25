import React, { useEffect } from "react";
import { Link } from "react-router-dom";

// import authorArray from "../../DataJS/authors.js";
import { useApiContext } from "../../context/ApiContext.jsx";

const Authors = () => {
  // const [authors, setAuthors] = useState([]);
  // data fetching
  const { author, fetchAuthor } = useApiContext();

  useEffect(() => {
    fetchAuthor();
  }, [fetchAuthor]);

  // useEffect(() => {
  //   setAuthors(authorArray);
  // }, []);

  return (
    <div className="feature-author space">
      <div className="container">
        <div className="title-area2 animation-style1 title-anime">
          {/* <h2 className="sec-title title-anime__title fw-normal">Featured Authors</h2> */}
          <h2 className="sec-title title-anime__title fw-normal fs-1">
            লেখকগণ
          </h2>
          <Link
            className="vs-btn wow animate__flipInX fw-normal py-2 fs-5"
            data-wow-delay="0.70s"
            to="/authors"
          >
            {/* View More */}
            আরও দেখুন
          </Link>
        </div>
        <div className="row g-4">
          {author.slice(0, 6).map((auth) => {
            return (
              <div
                key={author.id}
                className="col-xl-2 col-lg-3 col-md-4 col-6 wow animate__fadeInUp"
                data-wow-delay="0.20s"
              >
                <div className="feature-style2">
                  <span className="feature-img">
                    {/* <img src={author.img} alt="feature imagee"  style={{height: "195px", width: "195px"}}/> */}
                    <img
                      src={auth.image}
                      alt={auth.name || auth.english_name}
                      style={{ height: "195px", width: "195px" }}
                    />
                  </span>
                  <h2 className="feature-title fs-5 fw-normal">
                    {/* <Link to={`/authors/author-details/${auth.id}`}>
                      {auth.name}
                    </Link> */}
                    <Link to={`/authors/author-details/${auth.id}`}>
                      {auth.name || auth.english_name}
                    </Link>
                  </h2>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Authors;
