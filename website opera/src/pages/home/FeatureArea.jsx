import React, { useEffect } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { useApiContext } from "../../context/ApiContext";

const FeatureArea = () => {
  // data fetching
  const { unpaginate_feature, fetchUnpaginateFeature } = useApiContext();

  useEffect(() => {
    fetchUnpaginateFeature();
  }, [fetchUnpaginateFeature]);

  return (
    <Wrapper>
      <div className="feature-layout1 space-bottom">
        <div className="container">
          <div className="row g-4">
            {/* {featureData.map((item) => ( */}
            {unpaginate_feature &&
              unpaginate_feature.map((item) => (
                <div
                  key={item.id}
                  className="col-lg-4 col-md-6 text-center wow animate__fadeInUp"
                  data-wow-delay={item.delay}
                >
                  <div className="feature-style1">
                    <span className="feature-icon">
                      <img
                        className="icon-1"
                        // src={item.icon1}
                        src={item.feature_image_one}
                        alt="feature icon"
                      />
                      <img
                        className="icon-2"
                        // src={item.icon2}
                        src={item.feature_image_two}
                        alt="feature icon"
                      />
                    </span>

                    <div className="feature-body">
                      <h2 className="feature-title fw-normal">
                        <Link to="#">{item.feature_title}</Link>
                      </h2>
                      {/* <p className="feature-text fw-normal">{item.desc}</p> */}
                    </div>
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
  .feature-style1 {
    background-color: var(--body-color);
    border-bottom: 3px solid #ff3333 !important;
    transition: 0.3s;
  }

  .feature-style1:hover {
    background-color: #ff3333 !important;
    border-color: #ffffff !important;
  }

  /* ICON DEFAULT */
  .feature-icon {
    background-color: #ff3333 !important;
    transition: 0.3s;
  }

  /* ICON CHANGE WHEN PARENT HOVER */
  .feature-style1:hover .feature-icon {
    background-color: #ffffff !important;
  }
`;

export default FeatureArea;
