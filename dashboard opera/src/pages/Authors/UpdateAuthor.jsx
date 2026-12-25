import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import Footer from "../../components/Footer";
import { Link, useNavigate, useParams } from "react-router-dom";

import { Formik, Form as FormikForm } from "formik";
import InputGroup from "react-bootstrap/InputGroup";
import Form from "react-bootstrap/Form";
import JoditEditor from "jodit-react";
import * as yup from "yup";
import axios from "axios";

const schema = yup.object().shape({
  status: yup.boolean(),
  name: yup.string().required("Name is a required field!"),
  english_name: yup.string().required("English Name is a required field!"),
  facebook: yup.string(),
  twitter: yup.string(),
  instagram: yup.string(),
  youtube: yup.string(),
  details: yup.mixed(),
  image: yup.mixed(),
});

const validate = (values) => {
  let errors = {};
  return errors;
};

const UpdateAuthor = () => {
  const [message, setMessage] = useState();
  const [item, setItem] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  const editor = useRef(null);
  const [content, setContent] = useState("");

  const [showImage, setShowImage] = useState(null);
  const onImageChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      setShowImage(URL.createObjectURL(event.target.files[0]));
    }
  };

  // update
  const updatedValues = {
    status:
      item.status === true ? "true" : item.status === false ? "false" : "",
    name: item.name ? item.name : "",
    english_name: item.english_name ? item.english_name : "",
    facebook: item.facebook ? item.facebook : "",
    twitter: item.twitter ? item.twitter : "",
    instagram: item.instagram ? item.instagram : "",
    youtube: item.youtube ? item.youtube : "",
    details: item.details ? item.details : "",
    image: item.image ? item.image : "",
  };

  const UpdateBlogFunc = async (values) => {
    let formfield = new FormData();

    formfield.append("status", values.status === "true");
    formfield.append("name", values.name);
    formfield.append("english_name", values.english_name);
    formfield.append("facebook", values.facebook);
    formfield.append("twitter", values.twitter);
    formfield.append("instagram", values.instagram);
    formfield.append("youtube", values.youtube);
    formfield.append("details", content);
    if (values.image !== item.image) {
      formfield.append("image", values.image);
    }

    await axios({
      method: "PATCH",
      url: `${process.env.REACT_APP_BASE_URL}/author_api/author/${item.id}/`,
      data: formfield,
    })
      .then((response) => {
        setMessage(response.success, "Blog is successfully updated...");
        navigate("/blogs");
        window.location.reload(false);
      })
      .catch((error) => {
        setMessage(error.message, "Error");
      });
  };

  const submitUpdateBlogForm = async (
    values,
    { setErrors, setSubmitting, resetForm },
  ) => {
    try {
      setSubmitting(true);
      await UpdateBlogFunc(values);
      setSubmitting(false);
      // resetForm();
    } catch (error) {
      setErrors({ error: error.message });
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const updateHome = async (id) => {
      const { data } = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/author_api/author/${id}/`,
      );
      setItem(data);
      setShowImage(data.image);
      setContent(data.details);
    };
    updateHome(id);
  }, [id]);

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
                    <Link to="/">ড্যাশবোর্ড</Link> | আপডেট লেখক
                  </h4>
                </div>

                <div className="card-body">
                  <Formik
                    enableReinitialize={true}
                    initialValues={updatedValues}
                    validationSchema={schema}
                    onSubmit={submitUpdateBlogForm}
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
                        <div className="row">
                          <div className="col-lg-6">
                            <Form.Group className="form-outline mb-3">
                              <Form.Label>
                                Name
                                <span className="text-danger">*</span>
                              </Form.Label>
                              <InputGroup hasValidation>
                                <Form.Control
                                  type="text"
                                  name="name"
                                  id="name"
                                  value={values.name}
                                  onChange={handleChange}
                                  isInvalid={!!touched.name && !!errors.name}
                                  isValid={touched.name && !errors.name}
                                  className="form-control mb-0"
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors.name}
                                </Form.Control.Feedback>
                              </InputGroup>
                            </Form.Group>
                          </div>

                          <div className="col-lg-6">
                            <Form.Group className="form-outline mb-3">
                              <Form.Label>
                                English Name
                                <span className="text-danger">*</span>
                              </Form.Label>
                              <InputGroup hasValidation>
                                <Form.Control
                                  type="text"
                                  name="english_name"
                                  id="english_name"
                                  value={values.english_name}
                                  onChange={handleChange}
                                  isInvalid={
                                    !!touched.english_name &&
                                    !!errors.english_name
                                  }
                                  isValid={
                                    touched.english_name && !errors.english_name
                                  }
                                  className="form-control mb-0"
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors.english_name}
                                </Form.Control.Feedback>
                              </InputGroup>
                            </Form.Group>
                          </div>
                        </div>

                        <div className="row">
                          <div className="col-lg-3">
                            <Form.Group className="form-outline mb-3">
                              <Form.Label>
                                Facebook
                                <span className="text-danger">*</span>
                              </Form.Label>
                              <InputGroup hasValidation>
                                <Form.Control
                                  type="text"
                                  name="facebook"
                                  id="facebook"
                                  value={values.facebook}
                                  onChange={handleChange}
                                  isInvalid={
                                    !!touched.facebook && !!errors.facebook
                                  }
                                  isValid={touched.facebook && !errors.facebook}
                                  className="form-control mb-0"
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors.facebook}
                                </Form.Control.Feedback>
                              </InputGroup>
                            </Form.Group>
                          </div>

                          <div className="col-lg-3">
                            <Form.Group className="form-outline mb-3">
                              <Form.Label>
                                Twitter
                                <span className="text-danger">*</span>
                              </Form.Label>
                              <InputGroup hasValidation>
                                <Form.Control
                                  type="text"
                                  name="twitter"
                                  id="twitter"
                                  value={values.twitter}
                                  onChange={handleChange}
                                  isInvalid={
                                    !!touched.twitter && !!errors.twitter
                                  }
                                  isValid={touched.twitter && !errors.twitter}
                                  className="form-control mb-0"
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors.twitter}
                                </Form.Control.Feedback>
                              </InputGroup>
                            </Form.Group>
                          </div>

                          <div className="col-lg-3">
                            <Form.Group className="form-outline mb-3">
                              <Form.Label>
                                Instagram
                                <span className="text-danger">*</span>
                              </Form.Label>
                              <InputGroup hasValidation>
                                <Form.Control
                                  type="text"
                                  name="instagram"
                                  id="instagram"
                                  value={values.instagram}
                                  onChange={handleChange}
                                  isInvalid={
                                    !!touched.instagram && !!errors.instagram
                                  }
                                  isValid={
                                    touched.instagram && !errors.instagram
                                  }
                                  className="form-control mb-0"
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors.instagram}
                                </Form.Control.Feedback>
                              </InputGroup>
                            </Form.Group>
                          </div>

                          <div className="col-lg-3">
                            <Form.Group className="form-outline mb-3">
                              <Form.Label>
                                Youtube
                                <span className="text-danger">*</span>
                              </Form.Label>
                              <InputGroup hasValidation>
                                <Form.Control
                                  type="text"
                                  name="youtube"
                                  id="youtube"
                                  value={values.youtube}
                                  onChange={handleChange}
                                  isInvalid={
                                    !!touched.youtube && !!errors.youtube
                                  }
                                  isValid={touched.youtube && !errors.youtube}
                                  className="form-control mb-0"
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors.youtube}
                                </Form.Control.Feedback>
                              </InputGroup>
                            </Form.Group>
                          </div>
                        </div>

                        <div className="row">
                          <div className="col-lg-6">
                            <Form.Group className="form-outline mb-0 col-lg-12">
                              <Form.Label>
                                Description<span></span>
                              </Form.Label>
                              <InputGroup hasValidation>
                                <JoditEditor
                                  name="description"
                                  id="description"
                                  ref={editor}
                                  value={content}
                                  onChange={(newContent) =>
                                    setContent(newContent)
                                  }
                                />

                                <Form.Control.Feedback type="invalid">
                                  {errors.description}
                                </Form.Control.Feedback>
                              </InputGroup>
                            </Form.Group>
                          </div>

                          <div className="col-lg-6">
                            <Form.Group className="form-outline mb-3 w-100 imgDiv divv">
                              <Form.Label>
                                Image
                                <span className="text-danger">*</span>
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
                                    alt="img"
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

                        <div className="d-flex justify-content-end gap-2 my-2">
                          <button type="reset" className="btn btn-danger">
                            Cancel
                          </button>
                          <button
                            className="btn btn-success"
                            type="submit"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? "Submitting..." : "Update Author"}
                          </button>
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

              {/* ========= Add Customer Modal ========= */}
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

export default UpdateAuthor;
