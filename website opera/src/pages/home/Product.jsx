import React, { useEffect, useRef } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

import { useCartContext } from "../../context/CartContext.jsx";
import convertToBanglaNumber from "../../components/banglaConvert/convertToBanglaNumber.jsx";
// import convertBanglaPercentage from "../../components/banglaConvert/convertBanglaPercentage.jsx";

// import categoriesArray from "../../DataJS/categories.js";
// import AuthorsArray from "../../../src/DataJS/authors.js";
// import ProductArray from "../../../src/DataJS/Products.js";
import { useApiContext } from "../../context/ApiContext.jsx";

const Product = () => {
  // const { cart, addToCart, addToWishlist, wishlist } = useCartContext();
  const {
    cart,
    addToCart,
    removeCart,
    addToWishlist,
    removeWishlist,
    wishlist,
  } = useCartContext();

  // data fetching
  const { books, author, fetchBooks, fetchAuthor } = useApiContext();

  // const [products, setProducts] = useState([]);
  // const [authors, setAuthors] = useState([]);
  // const [categories, setCategories] = useState([]);
  const swiperRef = useRef(null);

  useEffect(() => {
    fetchBooks();
    fetchAuthor();
  }, [fetchAuthor, fetchBooks]);

  // useEffect(() => {
  //   setProducts(ProductArray);
  //   setAuthors(AuthorsArray);
  //   // setCategories(categoriesArray);
  // }, []);

  const allNewBook =
    // products && products.filter((prod) => prod.isNewBook === true);
    books && books.filter((prod) => prod.isNewBook === true);

  // const isWishlisted = wishlist.some((item) => item.id === book.id);
  // const isInCart = cart.some((item) => item.productId === book.id);

  // const getAuthorName = (book) => {
  //   // const author = authors.find((item) => item.id === book.authorId);
  //   const authors = author.find((item) => item.id === book.authorId);

  //   return /^[A-Za-z0-9\s.,'"():&-]+$/.test(book.title)
  //     ? authors?.englishName
  //     : authors?.name;
  // };

  // Get Author Name Based on Book Title Language
  const getAuthorName = (book) => {
    const authorData = author?.find((item) => item.id === book.author?.id);
    return /^[A-Za-z]/.test(book.title)
      ? authorData?.english_name || authorData?.name
      : book.author?.name;
  };

  const next = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  const prev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  return (
    <Wrapper>
      <section
        className="books-layout1 space"
        style={{
          backgroundImage: `url("/assets/img/bg/section-bg2.jpg")`,
        }}
      >
        <div className="container">
          <div className="title-area text-center">
            {/* <h2 className="sec-title fw-normal">Book Of The Month</h2> */}
            {/* <h2 className="sec-title fw-normal fs-1">মাসের সেরা বই</h2> */}
            <h2 className="sec-title fw-normal fs-1">নতুন বই</h2>
          </div>

          <div className="book-carousel mt-4">
            <Swiper
              modules={[Autoplay]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              spaceBetween={0}
              slidesPerView={6}
              slidesPerGroup={1}
              loop={allNewBook.length > 6}
              speed={500}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              watchOverflow={true}
              observer={true}
              observeParents={true}
              breakpoints={{
                // MOBILE
                0: {
                  slidesPerView: 1,
                  slidesPerGroup: 1,
                  spaceBetween: 0,
                },
                // SMALL MOBILE
                375: {
                  slidesPerView: 1,
                  slidesPerGroup: 1,
                  spaceBetween: 0,
                },
                // LARGE MOBILE
                576: {
                  slidesPerView: 1,
                  slidesPerGroup: 1,
                  spaceBetween: 0,
                },
                // TABLET / MEDIUM
                768: {
                  slidesPerView: 1,
                  slidesPerGroup: 1,
                  spaceBetween: 0,
                },

                // LARGE TABLET
                992: {
                  slidesPerView: 1,
                  slidesPerGroup: 1,
                  spaceBetween: 0,
                },

                // DESKTOP
                1200: {
                  slidesPerView: 6,
                  slidesPerGroup: 1,
                  spaceBetween: 0,
                },
              }}
              className="book-swiper"
            >
              {allNewBook &&
                allNewBook.map((book) => {
                  const isWishlisted = wishlist.some(
                    (item) => item.id === book.id,
                  );

                  const isInCart = cart.some(
                    (item) => item.productId === book.id,
                  );

                  return (
                    <SwiperSlide key={book.id} className="px-2">
                      <div className="product-style1">
                        <div className="product-img position-relative">
                          <img
                            // src={book.img}
                            src={book.image}
                            alt={book.title}
                            className="img-fluid"
                            style={{
                              height: "310px",
                            }}
                          />
                          <div className="product-btns">
                            {/* <Link
                            to="/wishlist"
                            className="icon-btn wishlist"
                            onClick={() => addToWishlist(book)}
                          >
                            <i className="far fa-heart"></i>
                          </Link> */}

                            <Link
                              // to="/wishlist"
                              className="icon-btn wishlist"
                              data-tooltip-id="wishlist-tooltip"
                              data-tooltip-content={
                                isWishlisted
                                  ? "Already in Wishlist"
                                  : "Add to Wishlist"
                              }
                              // onClick={() => addToWishlist(book)}
                              onClick={(e) => {
                                e.preventDefault();

                                if (isWishlisted) {
                                  removeWishlist(book.id);
                                } else {
                                  addToWishlist(book);
                                }
                              }}
                            >
                              <i
                                className={
                                  isWishlisted ? "fas fa-heart" : "far fa-heart"
                                }
                                style={{ color: isWishlisted ? "#CC0033" : "" }}
                              />
                            </Link>
                            <Tooltip
                              id="wishlist-tooltip"
                              place="left"
                              offset={1}
                              className="wishlist-tooltip"
                            />

                            {/* <Link
                            to="/cart"
                            className="icon-btn cart"
                            onClick={() =>
                              addToCart(book.id, 1, null, null, book)
                            }
                          >
                            <i className="fa-solid fa-basket-shopping"></i>
                          </Link> */}
                            <Link
                              // to="/cart"
                              className="icon-btn cart"
                              data-tooltip-id="cart-tooltip"
                              data-tooltip-content={
                                isInCart ? "Already in Cart" : "Add to Cart"
                              }
                              // onClick={() =>
                              //   addToCart(book.id, 1, null, null, book)
                              // }
                              onClick={(e) => {
                                e.preventDefault();

                                if (isInCart) {
                                  const cartItem = cart.find(
                                    (item) => item.productId === book.id,
                                  );

                                  if (cartItem) {
                                    removeCart(cartItem.id);
                                  }
                                } else {
                                  addToCart(book.id, 1, null, null, book);
                                }
                              }}
                            >
                              <i
                                className="fa-solid fa-basket-shopping"
                                style={{
                                  color: isInCart ? "#CC0033" : "",
                                }}
                              ></i>
                            </Link>
                            <Tooltip
                              id="cart-tooltip"
                              place="left"
                              offset={1}
                              className="wishlist-tooltip"
                            />
                          </div>

                          {/* <ul className="post-box">
                            {book.badge.map((tag, idx) => (
                              <li
                                key={idx}
                                className={tag === "Hot" ? "hot-badge" : ""}
                              >
                                {tag === "Hot"
                                  ? "হট"
                                  : convertBanglaPercentage(tag)}
                              </li>
                            ))}
                          </ul> */}
                          <ul className="post-box">
                            <li className="২৫">হট</li>
                            <li>২৫%</li>
                          </ul>
                        </div>
                        <div className="product-content mt-3 ">
                          <div className="product-rating mb-1">
                            <span className="star" style={{ fontSize: "16px" }}>
                              <i className="fas fa-star"></i> ({book.rating})
                            </span>
                            <ul className="price-list">
                              <li>
                                <del style={{ fontSize: "18px" }}>
                                  {/* ৳{convertToBanglaNumber(book.oldPrice)} */}
                                  ৳{convertToBanglaNumber(book.old_price)}
                                </del>
                              </li>
                              <li style={{ fontSize: "18px" }}>
                                <span className="fw-normal">৳</span>
                                {convertToBanglaNumber(book.price)}
                              </li>
                            </ul>
                          </div>
                          {/* <span
                        className="stock-badge"
                        style={{
                          color: book.inStock ? "#28a745" : "#FF3333",
                          fontWeight: "600",
                          fontSize: "14px",
                          padding: "3px 8px",
                          borderRadius: "4px",
                          background: book.inStock
                            ? "rgba(40,167,69,0.1)"
                            : "rgba(220,53,69,0.1)",
                        }}
                      >
                        {book.inStock ? "In Stock" : "Out of Stock"}
                      </span> */}
                          <h2 className="product-title fs-5 fw-normal mt-2 text-center">
                            <Link to="/books">{book.title}</Link>
                          </h2>{" "}
                          <span className="product-author d-block fs-6 mb-1 text-center">
                            {/* <strong>By:</strong> {book.author} */}
                            {/* {book.author} */}
                            {/* {
                            AuthorsArray.find(
                              (author) => author.id === book.authorId,
                            )?.name
                          } */}
                            {getAuthorName(book)}
                          </span>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
            </Swiper>
          </div>

          {/* Custom arrows */}
          <div className="arraw-area mt-4 d-flex justify-content-center gap-2">
            <button
              className="icon-btn border-none"
              onClick={prev}
              // style={{ backgroundColor: "#FF3333" }}
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <button
              className="icon-btn"
              onClick={next}
              // style={{ backgroundColor: "#FF3333" }}
            >
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </section>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  /* ===== SWIPER ===== */
  .book-swiper {
    width: 100%;
    overflow: hidden;
  }

  .book-swiper .swiper-slide {
    height: auto;
  }

  .book-carousel-wrapper {
    width: 100%;
    overflow: hidden;
  }
  /* ===== SWIPER ===== */

  /* Arrow button default */
  .arraw-area .icon-btn {
    background-color: #ff3333 !important;
    color: #ffffff !important;
    border: 1px solid #ff3333;
  }

  /* Icon color */
  .arraw-area .icon-btn i {
    color: #ffffff !important;
  }

  /* Hover state */
  .arraw-area .icon-btn:hover {
    background-color: #ffffff !important;
    color: #ff3333 !important;
    border: 1px solid #ff3333;
  }

  /* Hover icon color */
  .arraw-area .icon-btn:hover i {
    color: #ff3333 !important;
  }

  .product-title a:hover {
    color: #ff3333 !important;
  }
  .price-list li {
    color: #ff3333 !important;
  }
  .product-rating .star i {
    color: #ff3333 !important;
  }
  .post-box li.hot-badge {
    background-color: #ff3333 !important;
  }
  .product-style1 .product-btns .icon-btn:hover {
    color: var(--white-color);
    background-color: #ff3333 !important;
  }
  .product-style1 .product-btns .icon-btn {
    color: #ff3333 !important;
  }
  .product-style1 .product-btns .icon-btn:hover {
    color: #ffffff !important;
    /* font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif; */
  }

  .wishlist-tooltip,
  .cart-tooltip {
    /* padding: 0px -30px !important; */
    padding: 0px !important;
    font-size: 12px !important;
    border-radius: 3px !important;
    line-height: 1 !important;
    z-index: 9999 !important;
  }

  @media only screen and (max-width: 425px) {
  }
  @media only screen and (max-width: 375px) {
  }
  @media only screen and (max-width: 320px) {
  }
`;

export default Product;
