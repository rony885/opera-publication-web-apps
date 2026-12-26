import React, { useEffect } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

// import categoriesArray from "../../../src/DataJS/categories.js";
import { useApiContext } from "../../context/ApiContext.jsx";

const Categories = () => {
  // const [categories, setCategories] = useState([]);
  // data fetching
  const { unpaginate_category, fetchUnpaginateCategory } = useApiContext();

  useEffect(() => {
    fetchUnpaginateCategory();
  }, [fetchUnpaginateCategory]);

  // useEffect(() => {
  //   setCategories(categoriesArray);
  // }, []);

  return (
    <Wrapper>
      <section className="categories-layout2 space-top">
        <div className="container space-bottom position-relative">
          <div className="title-area2 animation-style1 title-anime">
            {/* <h2 className="sec-title title-anime__title fw-normal">Top Categories</h2> */}
            <h2 className="sec-title title-anime__title fw-normal fs-1">
              ক্যাটাগরি
            </h2>
            <Link
              className="vs-btn wow animate__flipInX fw-normal py-2 fs-5"
              data-wow-delay="0.70s"
              to="/books"
            >
              {/* View More */}
              আরও দেখুন
            </Link>
          </div>

          <div className="row g-4">
            {/* {categories.slice(0, 6).map((category) => ( */}
            {unpaginate_category &&
              unpaginate_category.slice(0, 6).map((category) => (
                <div key={category.id} className="col-xl-2 col-md-4 col-6">
                  <div
                    className="categorie-style2 wow animate__fadeInUp"
                    data-wow-delay={category.delay}
                  >
                    <div className="categorie-img">
                      {/* <img src={category.img} alt="product imagee" /> */}
                      <img src={category.image} alt="product imagee" />
                    </div>
                    <h2 className="product-title fs-5 fw-normal">
                      <Link
                        to="/books"
                        onClick={() => {
                          localStorage.setItem(
                            "selectedCategory",
                            String(category.id),
                          );

                          localStorage.setItem("selectedSubCategory", "all");

                          window.dispatchEvent(
                            new CustomEvent("localStorageChange", {
                              detail: {
                                category: String(category.id),
                              },
                            }),
                          );
                        }}
                      >
                        {category.name}
                      </Link>
                    </h2>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .categorie-style2:hover {
    background-color: #ff3333 !important;
  }
`;

export default Categories;
