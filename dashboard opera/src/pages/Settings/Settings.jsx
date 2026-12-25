import React, { useEffect, useRef, useState } from "react";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

import { Formik, Form as FormikForm } from "formik";
import InputGroup from "react-bootstrap/InputGroup";
import Form from "react-bootstrap/Form";
import JoditEditor from "jodit-react";
import * as yup from "yup";
import axios from "axios";

const schema = yup.object().shape({
  company_name: yup.string().required("Name is a required field!"),
  address: yup.string().required("Address is a required field!"),
  company_phone: yup.string().required("Number is a required field!"),
  other_phone: yup.string().required("Number is a required field!"),
  email: yup.string().required("Email is a required field!"),
  youtube_link: yup.string().required("Youtube Link is a required field!"),
  whatsapp_link: yup.string().required("WhatsApp Link is a required field!"),
  facebook_link: yup.string().required("Facebook Link is a required field!"),
  instagram_link: yup.string().required("Instragram Link is a required field!"),
  twitter_link: yup.string().required("Instragram Link is a required field!"),
  company_logo: yup.mixed().required("Logo is a required field!"),
  map_url: yup.string().required("Mapurl is a required field!"),
  terms_conditions: yup
    .string()
    .required("Terms Condition is a required field!"),
  privacy_policy: yup.string().required("Privacy Policy is a required field!"),
});

const validate = (values) => {
  let errors = {};

  if (!values.company_phone) {
    errors.company_phone = "Phone is required!";
  } else if (/^[0-9]+$/.test(values.company_phone) === false) {
    errors.company_phone = "Only numbers are allowed!";
  } else if (values.company_phone.length !== 11) {
    errors.company_phone = "Mobile Number contains 11 digits!";
  }

  if (!values.other_phone) {
    errors.other_phone = "Phone is required!";
  } else if (/^[0-9]+$/.test(values.other_phone) === false) {
    errors.other_phone = "Only numbers are allowed!";
  } else if (values.other_phone.length !== 11) {
    errors.other_phone = "Mobile Number contains 11 digits!";
  }

  return errors;
};

const Settings = () => {
  const [message, setMessage] = useState();
  const [item, setItem] = useState({});
  const editor = useRef(null);
  const [content, setContent] = useState("");

  const editor1 = useRef(null);
  const [content1, setContent1] = useState("");

  const [showLogo, setShowLogo] = useState(null);

  const onLogoChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      setShowLogo(URL.createObjectURL(event.target.files[0]));
    }
  };

  // update
  const updatedValues = {
    company_name: item.company_name ? item.company_name : "",
    address: item.address ? item.address : "",
    company_phone: item.company_phone ? item.company_phone : "",
    other_phone: item.other_phone ? item.other_phone : "",
    email: item.email ? item.email : "",
    youtube_link: item.youtube_link ? item.youtube_link : "",
    whatsapp_link: item.whatsapp_link ? item.whatsapp_link : "",
    facebook_link: item.facebook_link ? item.facebook_link : "",
    instagram_link: item.instagram_link ? item.instagram_link : "",
    twitter_link: item.twitter_link ? item.twitter_link : "",
    company_logo: item.company_logo ? item.company_logo : "",
    map_url: item.map_url ? item.map_url : "",
    terms_conditions: item.terms_conditions ? item.terms_conditions : "",
    privacy_policy: item.privacy_policy ? item.privacy_policy : "",
  };

  const UpdateGeneralSettingFunc = async (values) => {
    let formfield = new FormData();

    formfield.append("company_name", values.company_name);
    formfield.append("address", values.address);
    formfield.append("company_phone", values.company_phone);
    formfield.append("other_phone", values.other_phone);
    formfield.append("email", values.email);
    formfield.append("youtube_link", values.youtube_link);
    formfield.append("whatsapp_link", values.whatsapp_link);
    formfield.append("facebook_link", values.facebook_link);
    formfield.append("instagram_link", values.instagram_link);
    formfield.append("twitter_link", values.twitter_link);
    formfield.append("map_url", values.map_url);
    formfield.append("terms_conditions", content);
    formfield.append("privacy_policy", content1);

    if (values.company_logo !== item.company_logo) {
      formfield.append("company_logo", values.company_logo);
    }

    await axios({
      method: "PATCH",
      url: `${process.env.REACT_APP_BASE_URL}/settings_api/unpaginate_general_settings/1/`,
      data: formfield,
    })
      .then((response) => {
        setMessage(
          response.success,
          "General setting is successfuly updated...",
        );
        window.location.reload(false);
      })
      .catch((error) => {
        console.log(error);
        setMessage(error.message, "Error");
      });
  };

  const submitGeneralSettingForm = async (
    values,
    { setErrors, setSubmitting, resetForm },
  ) => {
    try {
      setSubmitting(true);
      await UpdateGeneralSettingFunc(values);
      setSubmitting(false);
      // resetForm();
    } catch (error) {
      setErrors({ error: error.message });
      setSubmitting(false);
    }
  };

  const updateGeneralSetting = async () => {
    const { data } = await axios.get(
      `${process.env.REACT_APP_BASE_URL}/settings_api/unpaginate_general_settings/1/`,
    );
    setItem(data && data);
    setShowLogo(data.company_logo);
    setContent(data.terms_conditions);
    setContent1(data.privacy_policy);
  };

  useEffect(() => {
    updateGeneralSetting();
  }, []);

  return (
    <div className="page-content">
      <div className="container-xxl">
        <div className="row">
          <div className="col-lg-12">
            <div className="card">
              {/* <div className="card-header">
                <h4 className="card-title d-flex align-items-center gap-1">
                  <iconify-icon
                    icon="solar:settings-bold-duotone"
                    className="text-primary fs-20"
                  ></iconify-icon>
                  General Settings
                </h4>
              </div> */}
              <div className="card-header d-flex justify-content-between align-items-center gap-1 mb-3">
                <h4
                  className="card-title flex-grow-1 fs-4 fw-normal"
                  style={{ fontFamily: "Chayalipi" }}
                >
                  <Link to="/">ড্যাশবোর্ড</Link> | সেটিংস
                </h4>
              </div>

              <div className="card-body">
                <Formik
                  enableReinitialize={true}
                  initialValues={updatedValues}
                  validationSchema={schema}
                  onSubmit={submitGeneralSettingForm}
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
                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label>
                              Company Name
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                type="text"
                                name="company_name"
                                id="company_name"
                                value={values.company_name}
                                onChange={handleChange}
                                isInvalid={
                                  !!touched.company_name &&
                                  !!errors.company_name
                                }
                                isValid={
                                  touched.company_name && !errors.company_name
                                }
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.company_name}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>

                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label className="labelText">
                              Address<span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                // as="textarea"
                                name="address"
                                id="address"
                                value={values.address}
                                onChange={handleChange}
                                isInvalid={
                                  !!touched.address && !!errors.address
                                }
                                isValid={touched.address && !errors.address}
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.address}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>

                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label>
                              Number
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                type="text"
                                name="company_phone"
                                id="company_phone"
                                value={values.company_phone}
                                onChange={handleChange}
                                isInvalid={
                                  !!touched.company_phone &&
                                  !!errors.company_phone
                                }
                                isValid={
                                  touched.company_phone && !errors.company_phone
                                }
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.company_phone}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label>
                              Other Number
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                type="text"
                                name="other_phone"
                                id="other_phone"
                                value={values.other_phone}
                                onChange={handleChange}
                                isInvalid={
                                  !!touched.other_phone && !!errors.other_phone
                                }
                                isValid={
                                  touched.other_phone && !errors.other_phone
                                }
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.other_phone}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>

                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label>
                              Email
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                type="text"
                                name="email"
                                id="email"
                                value={values.email}
                                onChange={handleChange}
                                isInvalid={!!touched.email && !!errors.email}
                                isValid={touched.email && !errors.email}
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.email}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>

                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label>
                              Whatsapp Link
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                type="text"
                                name="whatsapp_link"
                                id="whatsapp_link"
                                value={values.whatsapp_link}
                                onChange={handleChange}
                                isInvalid={
                                  !!touched.whatsapp_link &&
                                  !!errors.whatsapp_link
                                }
                                isValid={
                                  touched.whatsapp_link && !errors.whatsapp_link
                                }
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.whatsapp_link}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label>
                              Facebook Link
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                type="text"
                                name="facebook_link"
                                id="facebook_link"
                                value={values.facebook_link}
                                onChange={handleChange}
                                isInvalid={
                                  !!touched.facebook_link &&
                                  !!errors.facebook_link
                                }
                                isValid={
                                  touched.facebook_link && !errors.facebook_link
                                }
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.facebook_link}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>

                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label>
                              Instagram Link
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                type="text"
                                name="instagram_link"
                                id="instagram_link"
                                value={values.instagram_link}
                                onChange={handleChange}
                                isInvalid={
                                  !!touched.instagram_link &&
                                  !!errors.instagram_link
                                }
                                isValid={
                                  touched.instagram_link &&
                                  !errors.instagram_link
                                }
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.instagram_link}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>

                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label>
                              Twitter Link
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                type="text"
                                name="twitter_link"
                                id="twitter_link"
                                value={values.twitter_link}
                                onChange={handleChange}
                                isInvalid={
                                  !!touched.twitter_link &&
                                  !!errors.twitter_link
                                }
                                isValid={
                                  touched.twitter_link && !errors.twitter_link
                                }
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.twitter_link}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label>
                              Youtube Link
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                type="text"
                                name="youtube_link"
                                id="youtube_link"
                                value={values.youtube_link}
                                onChange={handleChange}
                                isInvalid={
                                  !!touched.youtube_link &&
                                  !!errors.youtube_link
                                }
                                isValid={
                                  touched.youtube_link && !errors.youtube_link
                                }
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.youtube_link}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>

                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3">
                            <Form.Label>
                              Map Url
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <Form.Control
                                type="text"
                                name="map_url"
                                id="map_url"
                                value={values.map_url}
                                onChange={handleChange}
                                isInvalid={
                                  !!touched.map_url && !!errors.map_url
                                }
                                isValid={touched.map_url && !errors.map_url}
                                className="form-control mb-0"
                              />
                              <Form.Control.Feedback type="invalid">
                                {errors.map_url}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>

                        <div className="col-lg-4">
                          <Form.Group className="form-outline mb-3 imgDiv divv">
                            <Form.Label>
                              Logo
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
                                onLogoChange(event);
                              }}
                              isInvalid={!!touched.image && !!errors.image}
                              isValid={touched.image && !errors.image}
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.image}
                            </Form.Control.Feedback>

                            {showLogo && (
                              <div>
                                <img
                                  alt="img"
                                  style={{
                                    width: "150px",
                                    height: "150px",
                                    marginTop: "20px",
                                    borderRadius: "50%",
                                  }}
                                  src={showLogo}
                                />
                              </div>
                            )}
                          </Form.Group>
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-lg-6">
                          <Form.Group className="form-outline mb-0 col-lg-12">
                            <Form.Label>
                              Terms & Conditions
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <JoditEditor
                                name="terms_conditions"
                                id="terms_conditions"
                                ref={editor}
                                value={content}
                                onChange={(newContent) =>
                                  setContent(newContent)
                                }
                              />

                              <Form.Control.Feedback type="invalid">
                                {errors.terms_conditions}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>

                        <div className="col-lg-6">
                          <Form.Group className="form-outline mb-0 col-lg-12">
                            <Form.Label>
                              Privacy Policy
                              <span className="text-danger">*</span>
                            </Form.Label>
                            <InputGroup hasValidation>
                              <JoditEditor
                                name="privacy_policy"
                                id="privacy_policy"
                                ref={editor1}
                                value={content1}
                                onChange={(newContent) =>
                                  setContent(newContent)
                                }
                              />

                              <Form.Control.Feedback type="invalid">
                                {errors.privacy_policy}
                              </Form.Control.Feedback>
                            </InputGroup>
                          </Form.Group>
                        </div>
                      </div>

                      <div className="my-4 d-flex rounded justify-content-end">
                        <button
                          className="btn btn-success"
                          type="submit"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? "Loading..." : "Save Change"}
                        </button>
                      </div>

                      {/* message  */}
                      {message && (
                        <h2 className="text-center m-5 text-capitalize">
                          {message}
                        </h2>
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
  );
};

export default Settings;
