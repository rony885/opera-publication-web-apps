import React, { useEffect } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { useApiContext } from "../../context/ApiContext";

// const offerData = [
//   {
//     id: 1,
//     banner_title: "E Emeher Mme",
//     banner_price: 85.0,
//     banner_background_image: "/assets/img/bg/offer-bg1.jpg",
//     banner_image: "/assets/img/offer/offer-img1.png",
//     banner_shape_image: "/assets/img/shapes/offer-shape1.png",
//   },
//   {
//     id: 2,
//     banner_title: "Viving Moneme",
//     banner_price: 85.0,
//     banner_background_image: "/assets/img/bg/offer-bg2.jpg",
//     banner_image: "/assets/img/offer/offer-img1.png",
//     banner_shape_image: "/assets/img/shapes/offer-shape2.png",
//   },
// ];

const OfferSection = () => {
  // data fetching
  const { unpaginate_banner, fetchUnpaginateBanner } = useApiContext();

  useEffect(() => {
    fetchUnpaginateBanner();
  }, [fetchUnpaginateBanner]);

  return (
    <Wrapper>
      <div className="offer-layout1 space-top">
        <div className="container">
          <div className="row g-4">
            {/* {offerData.map((offer, index) => ( */}
            {unpaginate_banner &&
              unpaginate_banner.map((offer, index) => (
                <div key={offer.id} className="col-xl-6 col-lg-6">
                  <div
                    className={`offer-style1 ${
                      index === 1 ? "white-style" : ""
                    } wow ${
                      index % 2 === 0
                        ? "animate__fadeInLeft"
                        : "animate__fadeInRight"
                    }`}
                    data-wow-delay="0.30s"
                    style={{
                      backgroundImage: `url(${offer.banner_background_image})`,
                    }}
                  >
                    <div className="offer-img">
                      <img src={offer.banner_image} alt={offer.banner_title} />
                    </div>
                    <div className="offer-content">
                      <div className="star-rating">
                        {[...Array(5)].map((_, index) => (
                          <i key={index} className="fa-solid fa-star"></i>
                        ))}
                      </div>
                      <h2 className="offer-title fw-normal">
                        {offer.banner_title}
                      </h2>
                      <p className="offer-price fw-normal">
                        Only From{" "}
                        <span
                          className="fw-normal"
                          style={{
                            color: index === 0 ? "#FF3333" : "inherit",
                          }}
                        >
                          {/* ৳{offer.banner_price.toFixed(2)} */}৳
                          {Number(offer.banner_price).toFixed(2)}
                        </span>
                      </p>
                      <Link className="vs-btn fw-normal" to="/books">
                        Shop Now
                      </Link>
                    </div>
                    <span
                      className="shape-mockup element1 z-index1 d-xxl-block d-none"
                      data-wow-delay="0.80s"
                      style={{ right: "0px", bottom: "-5px" }}
                    >
                      <img src={offer.banner_shape_image} alt="offer shape" />
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .star-rating,
  .star-rating i,
  .star-rating svg,
  .star-rating span {
    color: #ff3333 !important;
    fill: #ff3333 !important;
  }
`;

export default OfferSection;
