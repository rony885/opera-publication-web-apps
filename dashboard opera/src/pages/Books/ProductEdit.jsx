import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import Footer from "../../components/Footer";

import { Formik, Form as FormikForm, Field } from "formik";
import InputGroup from "react-bootstrap/InputGroup";
import Form from "react-bootstrap/Form";
import JoditEditor from "jodit-react";
import Select from "react-select";
import * as yup from "yup";
import axios from "axios";

import { useApiContext } from "../../context/ApiContext";

const schema = yup.object().shape({
  status: yup.boolean(),
  title: yup.string().required("Book Name is a required field!"),
  subtitle: yup.string().required("Sub Title is a required field!"),
  book_code: yup.string().required("Book Code is a required field!"),
  book_type: yup.string().required("Book Type is a required field!"),
  author: yup.string().required("Author is a required field!"),
  category: yup.string().required("Book Category is a required field!"),
  unit_type: yup.string().required("Book Unit Type is a required field!"),
  unit_quantity: yup.string(),
  old_price: yup.string().required("Old Price is a required field!"),
  discount: yup.string().required("Discount is a required field!"),
  price: yup.string().required("Price is a required field!"),
  stock: yup.string(),
  rating: yup.string(),
  total_pages: yup.string(),
  isNewBook: yup.boolean(),
  isUpcomingBook: yup.boolean(),
  isBestSellingBook: yup.boolean(),
  image: yup.mixed(),
  details: yup.string(),
  specification: yup.string(),
  review: yup.string(),
});

const validate = (values) => {
  let errors = {};

  return errors;
};

const ProductEdit = () => {
  // data fetching
  const {
    category,
    fetchCategory,
    authors,
    fetchAuthors,
    unit_type,
    fetchUnitType,
  } = useApiContext();

  useEffect(() => {
    fetchCategory();
    fetchAuthors();
    fetchUnitType();
  }, [fetchAuthors, fetchCategory, fetchUnitType]);

  const { productId } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState();
  const [item, setItem] = useState({});

  const editor = useRef(null);
  const [content, setContent] = useState("");
  const [content1, setContent1] = useState("");
  const [content2, setContent2] = useState("");

  const [showImage, setShowImage] = useState(null);

  const onImageChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      setShowImage(URL.createObjectURL(event.target.files[0]));
    }
  };

  const [categoryOptions, setCategoryOptions] = useState([]);
  const [authorOptions, setAuthorOptions] = useState([]);
  const [unitOptions, setUnitOptions] = useState([]);

  // useEffect(() => {
  //   // category
  //   const userCategoryOptions = category.map((user) => ({
  //     value: user.id,
  //     label: user.name,
  //   }));
  //   setCategoryOptions(userCategoryOptions);
  //   setCategoryOptions(userCategoryOptions);

  //   // Authors
  //   const userAuthorOptions = authors.map((user) => ({
  //     value: user.id,
  //     label: user.name,
  //   }));
  //   setAuthorOptions(userAuthorOptions);

  //   // unit type
  //   const userUnitOptions = unit_type.map((user) => ({
  //     value: user.id,
  //     label: user.name,
  //   }));
  //   setUnitOptions(userUnitOptions);
  // }, [authors, category, unit_type]);

  useEffect(() => {
    // Category Options
    const userCategoryOptions = category.map((user) => ({
      value: String(user.id),
      label: user.name,
    }));

    setCategoryOptions(userCategoryOptions);

    // Author Options
    const userAuthorOptions = authors.map((user) => ({
      value: String(user.id),
      label: user.name,
    }));

    setAuthorOptions(userAuthorOptions);

    // Unit Type Options
    const userUnitOptions = unit_type.map((user) => ({
      value: String(user.id),
      label: user.name,
    }));

    setUnitOptions(userUnitOptions);
  }, [authors, category, unit_type]);

  const customStyles = {
    option: (provided, state) => ({
      ...provided,
      borderBottom: "1px solid pink",
      color: state.isSelected ? "white" : "black",
      backgroundColor: state.isSelected ? "#009348" : "white",
      "&:hover": {
        backgroundColor: "#009348",
        color: "white",
      },
      padding: 10,
    }),
  };

  useEffect(() => {
    const loadProducts = async () => {
      const { data } = await axios.get(
        `${
          process.env.REACT_APP_BASE_URL
        }/book_api/unpaginate_book/${Number(productId)}/`,
        // `${process.env.REACT_APP_BASE_URL}/book_api/unpaginate_book/${productId}/`,
      );

      setItem(data);
      setShowImage(data.image);
      setContent(data.details);
      setContent1(data.specification);
      setContent2(data.review);
    };

    loadProducts();
  }, [productId]);

  // update
  const updatedValues = {
    status: item.status ? item.status : "",
    title: item.title ? item.title : "",
    subtitle: item.subtitle ? item.subtitle : "",
    book_code: item.book_code ? item.book_code : "",
    book_type: item.book_type ? item.book_type : "",
    // author: item.author ? item.author : "",
    // category: item.category ? item.category : "",
    // unit_type: item.unit_type ? item.unit_type : "",
    // Important: Get relationship IDs
    author: item.author?.id
      ? String(item.author.id)
      : item.author
        ? String(item.author)
        : "",

    category: item.category?.id
      ? String(item.category.id)
      : item.category
        ? String(item.category)
        : "",

    unit_type: item.unit_type?.id
      ? String(item.unit_type.id)
      : item.unit_type
        ? String(item.unit_type)
        : "",

    unit_quantity: item.unit_quantity ? item.unit_quantity : "",
    old_price: item.old_price ? item.old_price : "",
    discount: item.discount ? item.discount : "",
    price: item.price ? item.price : "",
    stock: item.stock ? item.stock : "",
    rating: item.rating ? item.rating : "",
    total_pages: item.total_pages ? item.total_pages : "",
    isNewBook: item.isNewBook ? item.isNewBook : "",
    isUpcomingBook: item.isUpcomingBook ? item.isUpcomingBook : "",
    isBestSellingBook: item.isBestSellingBook ? item.isBestSellingBook : "",
    image: item.image ? item.image : "",
    details: item.details ? item.details : "",
    specification: item.specification ? item.specification : "",
    review: item.review ? item.review : "",
  };

  const UpdateProductFunc = async (values) => {
    let formfield = new FormData();

    // formfield.append("status", values.status);
    // formfield.append("title", values.title);
    // formfield.append("subtitle", values.subtitle);
    // formfield.append("book_code", values.book_code);
    // formfield.append("book_type", values.book_type);
    // // formfield.append("author", values.author);
    // // formfield.append("category", values.category);
    // // formfield.append("unit_type", values.unit_type);

    // formfield.append("author_id", values.author);
    // formfield.append("category_id", values.category);
    // formfield.append("unit_type_id", values.unit_type);

    // formfield.append("unit_quantity", values.unit_quantity);
    // formfield.append("old_price", values.old_price);
    // formfield.append("discount", values.discount);
    // formfield.append("price", values.price);
    // formfield.append("stock", values.stock);
    // formfield.append("rating", values.rating);
    // formfield.append("total_pages", values.total_pages);
    // formfield.append("isNewBook", values.isNewBook);
    // formfield.append("isUpcomingBook", values.isUpcomingBook);
    // formfield.append("isBestSellingBook", values.isBestSellingBook);
    // if (values.image) {
    //   formfield.append("image", values.image);
    // }
    // formfield.append("details", content);
    // formfield.append("specification", content1);
    // formfield.append("review", content2);

    formfield.append("status", values.status);
    formfield.append("title", values.title);
    formfield.append("subtitle", values.subtitle || "");
    formfield.append("book_code", values.book_code);
    formfield.append("book_type", values.book_type);

    // Foreign key IDs
    formfield.append("author_id", values.author);
    formfield.append("category_id", values.category);
    formfield.append("unit_type_id", values.unit_type);

    formfield.append("unit_quantity", values.unit_quantity || "");
    formfield.append("old_price", values.old_price);
    formfield.append("discount", values.discount);
    formfield.append("price", values.price);
    formfield.append("stock", values.stock || 0);
    formfield.append("rating", values.rating || 5);
    formfield.append("total_pages", values.total_pages || 0);

    // Boolean fields
    formfield.append("isNewBook", values.isNewBook);
    formfield.append("isUpcomingBook", values.isUpcomingBook);
    formfield.append("isBestSellingBook", values.isBestSellingBook);

    if (values.image) {
      formfield.append("image", values.image);
    }

    // Text editor fields
    formfield.append("details", content || "");
    formfield.append("specification", content1 || "");
    formfield.append("review", content2 || "");

    await axios({
      method: "PUT",
      url: `${process.env.REACT_APP_BASE_URL}/book_api/unpaginate_book/${item.id}/`,
      data: formfield,
    })
      .then((response) => {
        setMessage(response.success, "Book is successfully updated...");
        navigate("/books");
        window.location.reload(false);
      })
      .catch((error) => {
        console.log(error);
        setMessage(error.response.data.product_code || error.message);
      });
  };

  const submitUpdateProductForm = async (
    values,
    { setErrors, setSubmitting },
  ) => {
    try {
      UpdateProductFunc(values);
      setSubmitting(false);
    } catch (error) {
      setErrors({ err: error.message });
    }
  };

  return (
    <Wrapper>
      <div className="page-content">
        <div className="container-xxl">
          <div className="row">
            <div className="col-lg-12">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center gap-1">
                  <h4
                    className="card-title flex-grow-1 fs-4 fw-normal"
                    style={{ fontFamily: "Chayalipi" }}
                  >
                    <Link to="/">ড্যাশবোর্ড</Link> | আপডেট বই
                  </h4>
                </div>

                <div className="card-body">
                  <Formik
                    enableReinitialize={true}
                    initialValues={updatedValues}
                    validationSchema={schema}
                    onSubmit={submitUpdateProductForm}
                    validate={validate}
                  >
                    {({
                      handleSubmit,
                      handleChange,
                      values,
                      touched,
                      errors,
                      isSubmitting,
                      setFieldValue,
                    }) => (
                      <FormikForm noValidate onSubmit={(e) => handleSubmit(e)}>
                        <div className="">
                          <div className="row">
                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Name<span className="text-danger">*</span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Control
                                    type="text"
                                    name="title"
                                    id="title"
                                    value={values.title}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.title && !!errors.title
                                    }
                                    isValid={touched.title && !errors.title}
                                    className="form-control mb-0"
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.title}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Sub Title
                                  <span className="text-danger">*</span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Control
                                    type="text"
                                    name="subtitle"
                                    id="subtitle"
                                    value={values.subtitle}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.subtitle && !!errors.subtitle
                                    }
                                    isValid={
                                      touched.subtitle && !errors.subtitle
                                    }
                                    className="form-control mb-0"
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.subtitle}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Book Code
                                  <span className="text-danger">*</span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Control
                                    type="text"
                                    name="book_code"
                                    id="book_code"
                                    value={values.book_code}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.book_code && !!errors.book_code
                                    }
                                    isValid={
                                      touched.book_code && !errors.book_code
                                    }
                                    className="form-control mb-0"
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.book_code}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Book Type
                                  <span className="text-danger">*</span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Select
                                    name="book_type"
                                    id="book_type"
                                    value={values.book_type}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.book_type && !!errors.book_type
                                    }
                                    isValid={
                                      touched.book_type && !errors.book_type
                                    }
                                    className="form-control mb-0"
                                  >
                                    <option value="">Select</option>
                                    <option value={`Hard Copy`}>
                                      Hard Copy
                                    </option>
                                    <option value={`PDF`}>PDF</option>
                                    <option value={`E-Book`}>E-Book</option>
                                  </Form.Select>
                                  <Form.Control.Feedback type="invalid">
                                    {errors.book_type}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>
                          </div>

                          <div className="row">
                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3 divv">
                                <Form.Label>
                                  Authors<span className="text-danger">*</span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Field name="author">
                                    {({ field, form, meta }) => (
                                      <>
                                        <Select
                                          className="w-100"
                                          id="author"
                                          name="author"
                                          value={authorOptions.find(
                                            (option) =>
                                              option.value === field.value,
                                          )}
                                          onChange={(selectedOption) => {
                                            form.setFieldValue(
                                              field.name,
                                              selectedOption
                                                ? selectedOption.value
                                                : null,
                                            );
                                          }}
                                          options={authorOptions}
                                          isSearchable
                                          styles={customStyles}
                                          isInvalid={meta.touched && meta.error}
                                          isValid={meta.touched && !meta.error}
                                          onBlur={() =>
                                            form.setFieldTouched(
                                              field.name,
                                              true,
                                            )
                                          }
                                        />
                                        {meta.touched && meta.error && (
                                          <div className="invalid-feedback d-block">
                                            {meta.error}
                                          </div>
                                        )}
                                      </>
                                    )}
                                  </Field>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3 divv">
                                <Form.Label>
                                  Category<span className="text-danger">*</span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Field name="category">
                                    {({ field, form, meta }) => (
                                      <>
                                        <Select
                                          className="w-100"
                                          id="category"
                                          name="category"
                                          value={categoryOptions.find(
                                            (option) =>
                                              option.value === field.value,
                                          )}
                                          onChange={(selectedOption) => {
                                            form.setFieldValue(
                                              field.name,
                                              selectedOption
                                                ? selectedOption.value
                                                : null,
                                            );
                                          }}
                                          options={categoryOptions}
                                          isSearchable
                                          styles={customStyles}
                                          isInvalid={meta.touched && meta.error}
                                          isValid={meta.touched && !meta.error}
                                          onBlur={() =>
                                            form.setFieldTouched(
                                              field.name,
                                              true,
                                            )
                                          }
                                        />
                                        {meta.touched && meta.error && (
                                          <div className="invalid-feedback d-block">
                                            {meta.error}
                                          </div>
                                        )}
                                      </>
                                    )}
                                  </Field>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <div className="">
                                <div className="mb-3">
                                  <label
                                    htmlFor="layout"
                                    className="form-label"
                                  >
                                    Sub Category
                                  </label>
                                  <select
                                    disabled
                                    className="form-control"
                                    id="layout"
                                    data-choices
                                    data-choices-groups
                                    data-placeholder="Select Layout"
                                  >
                                    <option defaultValue="">Select</option>
                                    <option defaultValue="Fashion">Abc</option>
                                    <option defaultValue="Dining">Xyz</option>
                                  </select>
                                </div>
                              </div>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Status<span></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Select
                                    name="status"
                                    id="status"
                                    value={values.status}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.status && !!errors.status
                                    }
                                    isValid={touched.status && !errors.status}
                                    className="form-control mb-0"
                                  >
                                    <option value="">Select</option>
                                    <option value={`${true}`}>Active</option>
                                    <option value={`${false}`}>Inactive</option>
                                  </Form.Select>
                                  <Form.Control.Feedback type="invalid">
                                    {errors.status}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>
                          </div>

                          <div className="row">
                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Old Price
                                  <span className="text-danger">*</span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Control
                                    type="text"
                                    name="old_price"
                                    id="old_price"
                                    value={values.old_price}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.old_price && !!errors.old_price
                                    }
                                    isValid={
                                      touched.old_price && !errors.old_price
                                    }
                                    className="form-control mb-0"
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.old_price}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Discount (%)
                                  <span className="text-danger">*</span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Control
                                    type="text"
                                    name="discount"
                                    id="discount"
                                    value={values.discount}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.discount && !!errors.discount
                                    }
                                    isValid={
                                      touched.discount && !errors.discount
                                    }
                                    className="form-control mb-0"
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.discount}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Price
                                  <span className="text-danger">*</span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Control
                                    type="text"
                                    name="price"
                                    id="price"
                                    value={values.price}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.price && !!errors.price
                                    }
                                    isValid={touched.price && !errors.price}
                                    className="form-control mb-0"
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.price}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Book Total Page
                                  <span className="text-danger"></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Control
                                    type="text"
                                    name="total_pages"
                                    id="total_pages"
                                    value={values.total_pages}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.total_pages &&
                                      !!errors.total_pages
                                    }
                                    isValid={
                                      touched.total_pages && !errors.total_pages
                                    }
                                    className="form-control mb-0"
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.total_pages}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>
                          </div>

                          <div className="row">
                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Rating
                                  <span className="text-danger"></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Control
                                    type="text"
                                    name="rating"
                                    id="rating"
                                    value={values.rating}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.rating && !!errors.rating
                                    }
                                    isValid={touched.rating && !errors.rating}
                                    className="form-control mb-0"
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.rating}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Stock
                                  <span className="text-danger"></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Control
                                    type="text"
                                    name="stock"
                                    id="stock"
                                    value={values.stock}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.stock && !!errors.stock
                                    }
                                    isValid={touched.stock && !errors.stock}
                                    className="form-control mb-0"
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.stock}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-0 divv">
                                <Form.Label>
                                  Unit Type
                                  <span className="text-danger">*</span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Field name="unit_type">
                                    {({ field, form, meta }) => (
                                      <>
                                        <Select
                                          className="w-100"
                                          id="unit_type"
                                          name="unit_type"
                                          value={unitOptions.find(
                                            (option) =>
                                              option.value === field.value,
                                          )}
                                          onChange={(selectedOption) => {
                                            form.setFieldValue(
                                              field.name,
                                              selectedOption
                                                ? selectedOption.value
                                                : null,
                                            );
                                          }}
                                          options={unitOptions}
                                          isSearchable
                                          styles={customStyles}
                                          isInvalid={meta.touched && meta.error}
                                          isValid={meta.touched && !meta.error}
                                          onBlur={() =>
                                            form.setFieldTouched(
                                              field.name,
                                              true,
                                            )
                                          }
                                        />
                                        {meta.touched && meta.error && (
                                          <div className="invalid-feedback d-block">
                                            {meta.error}
                                          </div>
                                        )}
                                      </>
                                    )}
                                  </Field>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-0">
                                <Form.Label>
                                  Unit Quantity
                                  <span className="text-danger"></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Select
                                    name="unit_quantity"
                                    id="unit_quantity"
                                    value={values.unit_quantity}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.unit_quantity &&
                                      !!errors.unit_quantity
                                    }
                                    isValid={
                                      touched.unit_quantity &&
                                      !errors.unit_quantity
                                    }
                                    className="form-control mb-0"
                                  >
                                    <option value="">Select</option>
                                    <option value={`.5`}>.5</option>
                                    <option value={`1`}>1</option>
                                    <option value={`2`}>2</option>
                                    <option value={`5`}>5</option>
                                    <option value={`10`}>10</option>
                                  </Form.Select>
                                  <Form.Control.Feedback type="invalid">
                                    {errors.unit_quantity}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>
                          </div>

                          <div className="row">
                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  New Book<span className="text-danger"></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Select
                                    name="isNewBook"
                                    id="isNewBook"
                                    value={values.isNewBook}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.isNewBook && !!errors.isNewBook
                                    }
                                    isValid={
                                      touched.isNewBook && !errors.isNewBook
                                    }
                                    className="form-control mb-0"
                                  >
                                    <option value="">Select</option>
                                    <option value={`${true}`}>Active</option>
                                    <option value={`${false}`}>Inactive</option>
                                  </Form.Select>
                                  <Form.Control.Feedback type="invalid">
                                    {errors.isNewBook}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Upcoming Book
                                  <span className="text-danger"></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Select
                                    name="isUpcomingBook"
                                    id="isUpcomingBook"
                                    value={values.isUpcomingBook}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.isUpcomingBook &&
                                      !!errors.isUpcomingBook
                                    }
                                    isValid={
                                      touched.isUpcomingBook &&
                                      !errors.isUpcomingBook
                                    }
                                    className="form-control mb-0"
                                  >
                                    <option value="">Select</option>
                                    <option value={`${true}`}>Active</option>
                                    <option value={`${false}`}>Inactive</option>
                                  </Form.Select>
                                  <Form.Control.Feedback type="invalid">
                                    {errors.isUpcomingBook}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Best Seller Book
                                  <span className="text-danger"></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <Form.Select
                                    name="isBestSellingBook"
                                    id="isBestSellingBook"
                                    value={values.isBestSellingBook}
                                    onChange={handleChange}
                                    isInvalid={
                                      !!touched.isBestSellingBook &&
                                      !!errors.isBestSellingBook
                                    }
                                    isValid={
                                      touched.isBestSellingBook &&
                                      !errors.isBestSellingBook
                                    }
                                    className="form-control mb-0"
                                  >
                                    <option value="">Select</option>
                                    <option value={`${true}`}>Active</option>
                                    <option value={`${false}`}>Inactive</option>
                                  </Form.Select>
                                  <Form.Control.Feedback type="invalid">
                                    {errors.isBestSellingBook}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-3">
                              <Form.Group className="form-outline mb-3  imgDiv divv">
                                <Form.Label>
                                  Image<span></span>
                                </Form.Label>
                                <Form.Control
                                  type="file"
                                  name="image"
                                  id="image"
                                  onChange={(event) => {
                                    setFieldValue(
                                      "image",
                                      event.currentTarget.files[0],
                                    );
                                    onImageChange(event);
                                  }}
                                  isInvalid={!!touched.image && !!errors.image}
                                  isValid={touched.image && !errors.image}
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors.image}
                                </Form.Control.Feedback>

                                {showImage && (
                                  <div>
                                    <img
                                      alt="product preview img"
                                      style={{
                                        width: "150px",
                                        height: "150px",
                                        marginTop: "20px",
                                        borderRadius: "50%",
                                      }}
                                      src={showImage}
                                    />
                                  </div>
                                )}
                              </Form.Group>
                            </div>
                          </div>

                          <div className="row">
                            <div className="col-lg-6">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Descriptions<span></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <JoditEditor
                                    name="details"
                                    id="details"
                                    ref={editor}
                                    value={content}
                                    onChange={(newContent) =>
                                      setContent(newContent)
                                    }
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.details}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>

                            <div className="col-lg-6">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Specification<span></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <JoditEditor
                                    name="specification"
                                    id="specification"
                                    ref={editor}
                                    value={content1}
                                    onChange={(newContent) =>
                                      setContent1(newContent)
                                    }
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.specification}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>
                          </div>

                          <div className="row">
                            <div className="col-lg-6">
                              <Form.Group className="form-outline mb-3">
                                <Form.Label>
                                  Reviews<span></span>
                                </Form.Label>
                                <InputGroup hasValidation>
                                  <JoditEditor
                                    name="review"
                                    id="review"
                                    ref={editor}
                                    value={content2}
                                    onChange={(newContent) =>
                                      setContent2(newContent)
                                    }
                                  />
                                  <Form.Control.Feedback type="invalid">
                                    {errors.review}
                                  </Form.Control.Feedback>
                                </InputGroup>
                              </Form.Group>
                            </div>
                          </div>

                          <div className="d-flex justify-content-end gap-2 my-2">
                            <button type="reset" className="btn btn-danger">
                              Cancel
                            </button>
                            <button
                              className="btn btn-success"
                              type="submit"
                              disabled={isSubmitting}
                            >
                              {isSubmitting ? "Submitting..." : " Update Book"}
                            </button>
                          </div>
                        </div>

                        {/* message  */}
                        {message && (
                          <h2 className="text-center m-5">{message}</h2>
                        )}
                      </FormikForm>
                    )}
                  </Formik>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .choices__inner {
    background-color: transparent !important;
  }
  .choices__inner:focus {
    border: transparent !important;
  }
`;

export default ProductEdit;
