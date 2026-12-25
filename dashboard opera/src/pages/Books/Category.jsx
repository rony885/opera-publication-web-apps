import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Footer from "../../components/Footer";
import { Link, useNavigate } from "react-router-dom";
import "@iconify-icon/react";
import Tooltip from "@mui/material/Tooltip";

import { Formik, Form as FormikForm } from "formik";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import * as yup from "yup";
import axios from "axios";
import { useApiContext } from "../../context/ApiContext";

const initialValues = {
  status: "",
  name: "",
  image: "",
};

const schema = yup.object().shape({
  status: yup.boolean(),
  name: yup.string().required("Category Name is a required field!"),
  image: yup.mixed(),
});

const validate = (values) => {
  let errors = {};
  return errors;
};

const Category = () => {
  // data fetching
  const { category, fetchCategory } = useApiContext();

  useEffect(() => {
    fetchCategory();
  }, [fetchCategory]);

  const [message, setMessage] = useState();
  const navigate = useNavigate();
  const [item, setItem] = useState({});
  // const { id } = useParams();
  const [receivedId, setReceivedId] = useState(null);

  const [showImage, setShowImage] = useState(null);

  const onImageChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      setShowImage(URL.createObjectURL(event.target.files[0]));
    }
  };

  // add
  const AddCategoryFunc = async (values) => {
    let formfield = new FormData();

    formfield.append("status", values.status);
    formfield.append("name", values.name);
    if (values.image) {
      formfield.append("image", values.image);
    }

    await axios({
      method: "POST",
      url: `${process.env.REACT_APP_BASE_URL}/book_api/unpaginate_category/`,
      data: formfield,
    })
      .then((response) => {
        setMessage(response.success, "Category is successfuly created...");
        navigate("/category");
        window.location.reload(false);
      })
      .catch((error) => {
        setMessage(error.message, "Error");
        console.log(error);
      });
  };

  const submitAddCategoryForm = async (
    values,
    { setErrors, setSubmitting, resetForm },
  ) => {
    try {
      setSubmitting(true);
      await AddCategoryFunc(values);
      setSubmitting(false);
      // resetForm();
    } catch (error) {
      setErrors({ error: error.message });
      setSubmitting(false);
      console.log(error);
    }
  };

  // update
  const updatedValues = {
    status:
      item.status === true ? "true" : item.status === false ? "false" : "",
    name: item.name ? item.name : "",
    image: item.image ? item.image : "",
  };

  const UpdateCategoryFunc = async (values) => {
    let formfield = new FormData();

    formfield.append("status", values.status === "true");
    formfield.append("name", values.name);
    if (values.image !== item.image) {
      formfield.append("image", values.image);
    }

    await axios({
      method: "PATCH",
      url: `${process.env.REACT_APP_BASE_URL}/book_api/unpaginate_category/${item.id}/`,
      data: formfield,
    })
      .then((response) => {
        setMessage(response.success, "Category is successfully updated...");
        navigate("/category");
        window.location.reload(false);
      })
      .catch((error) => {
        setMessage(error.message, "Error");
      });
  };

  const submitUpdateCategoryForm = async (
    values,
    { setErrors, setSubmitting, resetForm },
  ) => {
    try {
      setSubmitting(true);
      await UpdateCategoryFunc(values);
      setSubmitting(false);
      // resetForm();
    } catch (error) {
      setErrors({ error: error.message });
      setSubmitting(false);
    }
  };

  // useEffect(() => {
  //   const updateCategory = async (id) => {
  //     const { data } = await axios.get(
  //       `${process.env.REACT_APP_BASE_URL}/book_api/unpaginate_category/${id}/`,
  //     );
  //     setItem(data);
  //     setShowImage(data.image);
  //   };
  //   updateCategory(id);
  // }, [id]);

  // delete
  // Get category by ID for update
  const updateCategory = async (id) => {
    try {
      const { data } = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/book_api/unpaginate_category/${id}/`,
      );

      setItem(data);
      setShowImage(data.image);
    } catch (error) {
      console.log("Category fetching error:", error);
    }
  };

  const getId = (id) => {
    setReceivedId(id);
  };

  const deleteCategory = async (id) => {
    await axios.delete(
      `${process.env.REACT_APP_BASE_URL}/book_api/unpaginate_category/${id}/`,
    );
    window.location.reload(false);
  };

  return (
    <Wrapper>
      <div className="page-content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xl-12">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center gap-1 mb-3 pb-2">
                  <h4
                    className="card-title flex-grow-1 fs-4 fw-normal"
                    style={{ fontFamily: "Chayalipi" }}
                  >
                    <Link to="/">ড্যাশবোর্ড</Link> | ক্যাটাগরি
                  </h4>
                  <button
                    className="btn btn-sm btn-primary fs-5"
                    data-bs-toggle="modal"
                    data-bs-target="#createModalCenteredScrollable"
                  >
                    অ্যাড ক্যাটাগরি
                  </button>
                </div>

                <div className="table-responsive">
                  <div className="barcode-input mb-2 mx-2">
                    <input
                      type="text"
                      className="form-control w-100"
                      placeholder="Search here..."
                    />
                  </div>
                  <table className="table align-middle mb-0 table-hover table-centered">
                    <thead className="bg-light">
                      <tr>
                        <th className="text-start" style={{ width: "20px" }}>
                          #
                        </th>
                        <th className="text-center">Image</th>
                        <th className="text-center">Name</th>
                        <th className="text-center">Status</th>
                        <th className="text-end">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {category.map((item, index) => {
                        return (
                          <tr key={item.id}>
                            <td className="text-start">{index + 1}</td>
                            <td>
                              <div className="d-flex align-items-center justify-content-center gap-2">
                                <div className="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                                  <img
                                    src={item.image}
                                    alt="Imagee"
                                    className="avatar-md"
                                  />
                                </div>
                              </div>
                            </td>
                            <td className="text-center">{item.name}</td>
                            <td className="text-center">
                              {item.status === true ? "Active" : "Inactive"}
                            </td>
                            <td>
                              <div className="d-flex gap-2 justify-content-end align-items-center">
                                <Tooltip title="Edit" arrow>
                                  <button
                                    type="button"
                                    className="btn btn-soft-primary btn-sm"
                                    data-bs-toggle="modal"
                                    data-bs-target="#exampleModalCenteredScrollable"
                                    onClick={() => updateCategory(item.id)}
                                  >
                                    <iconify-icon
                                      icon="solar:pen-2-broken"
                                      className="align-middle fs-18"
                                    ></iconify-icon>
                                  </button>
                                </Tooltip>

                                <Tooltip title="Delete" arrow>
                                  <button
                                    className="btn btn-soft-danger btn-sm"
                                    type="button"
                                    onClick={() => getId(item.id)}
                                  >
                                    <iconify-icon
                                      icon="solar:trash-bin-minimalistic-2-broken"
                                      className="align-middle fs-18"
                                      data-bs-toggle="modal"
                                      data-bs-target="#deleteModal"
                                    ></iconify-icon>
                                  </button>
                                </Tooltip>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="card-footer border-top">
                  <nav aria-label="Page navigation example">
                    <ul className="pagination justify-content-end mb-0">
                      <li className="page-item">
                        <Link className="page-link" to="#">
                          Previous
                        </Link>
                      </li>
                      <li className="page-item active">
                        <Link className="page-link" to="#">
                          1
                        </Link>
                      </li>
                      <li className="page-item">
                        <Link className="page-link" to="#">
                          2
                        </Link>
                      </li>
                      <li className="page-item">
                        <Link className="page-link" to="#">
                          3
                        </Link>
                      </li>
                      <li className="page-item">
                        <Link className="page-link" to="#">
                          Next
                        </Link>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>

              {/* ========= Add Modal ========= */}
              <div
                className="modal fade"
                id="createModalCenteredScrollable"
                readOnly="-1"
                aria-labelledby="createModalCenteredScrollableTitle"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5
                        className="modal-title"
                        id="createModalCenteredScrollableTitle"
                      >
                        অ্যাড ক্যাটাগরি
                      </h5>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>
                    <div className="modal-body">
                      <div className="card-body">
                        <Formik
                          initialValues={initialValues}
                          validationSchema={schema}
                          onSubmit={submitAddCategoryForm}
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
                            <FormikForm
                              noValidate
                              onSubmit={(e) => handleSubmit(e)}
                            >
                              <div className="row">
                                <div className="col-lg-12">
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
                                        isInvalid={
                                          !!touched.name && !!errors.name
                                        }
                                        isValid={touched.name && !errors.name}
                                        className="form-control mb-0"
                                      />
                                      <Form.Control.Feedback type="invalid">
                                        {errors.name}
                                      </Form.Control.Feedback>
                                    </InputGroup>
                                  </Form.Group>
                                </div>

                                <div className="col-lg-12">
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
                                        isValid={
                                          touched.status && !errors.status
                                        }
                                        className="form-control mb-0"
                                      >
                                        <option value="">Select</option>
                                        <option value={`${true}`}>
                                          Active
                                        </option>
                                        <option value={`${false}`}>
                                          Inactive
                                        </option>
                                      </Form.Select>
                                      <Form.Control.Feedback type="invalid">
                                        {errors.status}
                                      </Form.Control.Feedback>
                                    </InputGroup>
                                  </Form.Group>
                                </div>

                                <div className="col-lg-12">
                                  <Form.Group className="form-outline mb-3 imgDiv divv">
                                    <Form.Label>
                                      Image
                                      <span className="text-danger"></span>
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
                                      isInvalid={
                                        !!touched.image && !!errors.image
                                      }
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
                                  {isSubmitting
                                    ? "Submitting..."
                                    : " Add Category"}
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
                  </div>
                </div>
              </div>

              {/* ========= Update Modal ========= */}
              <div
                className="modal fade"
                id="exampleModalCenteredScrollable"
                readOnly="-1"
                aria-labelledby="exampleModalCenteredScrollableTitle"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5
                        className="modal-title"
                        id="exampleModalCenteredScrollableTitle"
                      >
                        আপডেট ক্যাটাগরি
                      </h5>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>
                    <div className="modal-body">
                      <div className="card-body">
                        <Formik
                          enableReinitialize={true}
                          initialValues={updatedValues}
                          validationSchema={schema}
                          onSubmit={submitUpdateCategoryForm}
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
                            <FormikForm
                              noValidate
                              onSubmit={(e) => handleSubmit(e)}
                            >
                              <div className="row">
                                <div className="col-lg-12">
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
                                        isInvalid={
                                          !!touched.name && !!errors.name
                                        }
                                        isValid={touched.name && !errors.name}
                                        classname="form-control mb-0"
                                      />
                                      <Form.Control.Feedback type="invalid">
                                        {errors.name}
                                      </Form.Control.Feedback>
                                    </InputGroup>
                                  </Form.Group>
                                </div>

                                <div className="col-lg-12">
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
                                        isValid={
                                          touched.status && !errors.status
                                        }
                                        className="form-control mb-0"
                                      >
                                        <option value="">Select</option>
                                        <option value={`${true}`}>
                                          Active
                                        </option>
                                        <option value={`${false}`}>
                                          Inactive
                                        </option>
                                      </Form.Select>
                                      <Form.Control.Feedback type="invalid">
                                        {errors.status}
                                      </Form.Control.Feedback>
                                    </InputGroup>
                                  </Form.Group>
                                </div>

                                <div className="col-lg-12">
                                  <Form.Group className="form-outline mb-3 imgDiv divv">
                                    <Form.Label>
                                      Image
                                      <span className="text-danger"></span>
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
                                      isInvalid={
                                        !!touched.image && !!errors.image
                                      }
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
                                <button
                                  type="reset"
                                  className="d-none btn btn-danger"
                                >
                                  Cancel
                                </button>
                                <button
                                  className="btn btn-success"
                                  type="submit"
                                  disabled={isSubmitting}
                                >
                                  {isSubmitting
                                    ? "Submitting..."
                                    : "Update Category"}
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
                  </div>
                </div>
              </div>

              {/* ========= Delete Modal ========= */}
              <div
                className="modal fade"
                id="deleteModal"
                tabIndex="-1"
                aria-labelledby="deleteModalLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5 className="modal-title" id="deleteModalLabel">
                        Delete Modal
                      </h5>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>

                    <div className="modal-body d-flex flex-column justify-content-center align-items-center text-center">
                      <iconify-icon
                        icon="solar:trash-bin-minimalistic-bold-duotone"
                        className="fs-1 text-danger mb-3"
                      ></iconify-icon>
                      <p className="mb-0">
                        Are you sure you want to delete this item?
                      </p>
                    </div>

                    <div className="modal-footer">
                      <button
                        type="button"
                        className="btn btn-light"
                        data-bs-dismiss="modal"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => deleteCategory(receivedId)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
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

export default Category;
