import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import Footer from "../../components/Footer";

import * as yup from "yup";
import axios from "axios";
import Form from "react-bootstrap/Form";
import { Formik, Form as FormikForm } from "formik";
import InputGroup from "react-bootstrap/InputGroup";

const initialValues = {
  email: "",
  name: "",
  // f_name: "",
  // l_name: "",
  // role: "",
  // phone: "",
  // eemmaaiill: "",
  //   password: "",
  //   confirm_password: "",
};

const schema = yup.object().shape({
  email: yup.string().required("Username is a required field!"),
  name: yup.string().required("Name is a required field!"),
  // f_name: yup.string().required("First name is a required field!"),
  // l_name: yup.string(),
  // role: yup.string().required("Role is a required field!"),
  // phone: yup.string().required("Phone is a required field!"),
  // eemmaaiill: yup.string().required("Email is a required field!"),
  image: yup.mixed(),
  //   password: yup.string().required("Password is a required field!"),
  //   confirm_password: yup
  //     .string()
  //     .required("Confirm Password is a required field!"),
});

const validate = (values) => {
  let errors = {};

  if (!values.phone) {
    errors.phone = "Phone is required!";
  } else if (/^[0-9\b]+$/.test(values.phone) === false) {
    errors.phone = "Only number!";
  } else if (values.phone.length !== 11) {
    errors.phone = "Mobile Number contains 11 digit!";
  }

  if (!values.eemmaaiill) {
    errors.eemmaaiill = "Email is required!";
  } else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.eemmaaiill) === false) {
    errors.eemmaaiill = "Invalid Email!";
  }

  //   if (!values.password) {
  //     errors.password = "Password is required!";
  //   } else if (values.password.length < 4) {
  //     errors.password = "Password is too short!";
  //   }

  //   if (!values.confirm_password) {
  //     errors.confirm_password = "Confirm password is required!";
  //   } else if (values.confirm_password.length < 4) {
  //     errors.confirm_password = "Confirm password is too short!";
  //   }

  return errors;
};

const AddUser = () => {
  const [message, setMessage] = useState();
  const navigate = useNavigate();

  // add
  const AddRegFunc = async (values) => {
    let formfield = new FormData();

    formfield.append("email", values.email);
    formfield.append("name", values.name);
    // formfield.append("f_name", values.f_name);
    // formfield.append("f_name", values.f_name);
    // formfield.append("l_name", values.l_name);
    // formfield.append("role", values.role);
    // formfield.append("phone", values.phone);
    // formfield.append("eemmaaiill", values.eemmaaiill);

    formfield.append("is_staff", true);
    formfield.append("password", "opera1234");
    formfield.append("confirm_password", "opera1234");

    await axios({
      method: "POST",
      url: `${process.env.REACT_APP_BASE_URL}/custom_user/register/`,
      headers: {
        "Content-Type": "application/json; charset=UTF-8; text/plain",
      },
      data: formfield,
    })
      .then((response) => {
        setMessage(response.success, "User is successfully created...");
        navigate("/user");
        window.location.reload(false);
      })
      .catch((error) => {
        console.log(error);
        setMessage(
          error.response.data.email ||
            // error.response.data.phone ||
            // error.response.data.eemmaaiill ||
            error.response.data.password ||
            error.response.data.confirm_password ||
            error.message,
          "Error",
        );
      });
  };

  const submitRegisterForm = async (
    values,
    { setErrors, setSubmitting, resetForm },
  ) => {
    try {
      setSubmitting(true); // Disable button during submission
      await AddRegFunc(values); // Ensure this function returns a promise
      setSubmitting(false); // Re-enable button if necessary after submission
      // resetForm(); // Uncomment if you want to reset the form after submission
    } catch (error) {
      setErrors({ error: error.message });
      setSubmitting(false); // Re-enable button in case of an error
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
                    <Link to="/">ড্যাশবোর্ড</Link> | অ্যাড ইউজার
                  </h4>
                </div>

                <div className="card-body">
                  <div className="row">
                    <div className="col-lg-4">
                      <form>
                        <div className="mb-3">
                          <label htmlFor="layout" className="form-label">
                            First Name
                          </label>
                          <input
                            type="text"
                            id="meta-tag"
                            className="form-control"
                          />
                        </div>
                      </form>
                    </div>
                    <div className="col-lg-4">
                      <form>
                        <div className="mb-3">
                          <label htmlFor="layout" className="form-label">
                            Last Name
                          </label>
                          <input
                            type="text"
                            id="meta-tag"
                            className="form-control"
                          />
                        </div>
                      </form>
                    </div>
                    <div className="col-lg-4">
                      <form>
                        <div className="mb-3">
                          <label htmlFor="layout" className="form-label">
                            User Name
                          </label>
                          <input
                            type="text"
                            id="meta-tag"
                            className="form-control"
                          />
                        </div>
                      </form>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-lg-4">
                      <form>
                        <div className="mb-3">
                          <label htmlFor="layout" className="form-label">
                            Role
                          </label>
                          <select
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
                      </form>
                    </div>
                    <div className="col-lg-4">
                      <form>
                        <div className="mb-3">
                          <label htmlFor="layout" className="form-label">
                            Phone
                          </label>
                          <input
                            type="text"
                            id="meta-tag"
                            className="form-control"
                          />
                        </div>
                      </form>
                    </div>
                    <div className="col-lg-4">
                      <form>
                        <div className="mb-3">
                          <label htmlFor="layout" className="form-label">
                            Email
                          </label>
                          <input
                            type="text"
                            id="meta-tag"
                            className="form-control"
                          />
                        </div>
                      </form>
                    </div>
                  </div>

                  <div className="d-flex justify-content-end gap-2 my-2">
                    <button type="submit" className="btn btn-success">
                      Add User
                    </button>
                    <button type="reset" className="btn btn-danger">
                      Cancel
                    </button>
                  </div>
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

export default AddUser;
