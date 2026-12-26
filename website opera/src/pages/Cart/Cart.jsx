import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import convertToBanglaNumber from "../../components/banglaConvert/convertToBanglaNumber";
import { useCartContext } from "../../context/CartContext";
import { useApiContext } from "../../context/ApiContext.jsx";

import axios from "axios";
import * as yup from "yup";
import { Formik, Form as FormikForm } from "formik";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";

const initialValues = {
  // courier: "",
  // customer: "",
  delivery_type: "",

  // order_date: "",
  // delivery_status: "",
  payment_method: "",
  // note: "",

  total_item: "",
  total_amount: "",
  discount: "",
  payable_amount: "",
  paid_amount: "",
  due_amount: "",
  delivery_charge: "",
  grand_total_amount: "",

  name: "",
  email: "",
  password: "",
  district: "",
  upazila: "",
  address: "",
};

const schema = yup.object().shape({
  // courier: yup.string().required("Courier is a required field!"),
  // customer: yup.string(),
  delivery_type: yup.string().required("Delivery Type is a required field!"),

  // order_date: yup.string().required("Order Date is a required field!"),
  // payment_method: yup.string().required("Payment Method is a required field!"),
  // delivery_status: yup.string(),
  // note: yup.string(),

  total_item: yup.string(),
  total_amount: yup.string(),
  discount: yup.string(),
  payable_amount: yup.string(),
  paid_amount: yup.string(),
  due_amount: yup.string(),
  delivery_charge: yup.string(),
  grand_total_amount: yup.string(),
});

const validate = (values) => {
  let errors = {};

  return errors;
};

const customerSchema = yup.object().shape({
  // courier: yup.string().required("Courier is a required field!"),
  // customer: yup.string(),
  // customer_type: yup.string().required("Customer Type is a required field!"),
  delivery_type: yup.string().required("Delivery Type is a required field!"),

  // order_date: yup.string().required("Order Date is a required field!"),
  // payment_method: yup.string().required("Payment Method is a required field!"),
  // delivery_status: yup.string(),
  // note: yup.string(),

  total_item: yup.string(),
  total_amount: yup.string(),
  discount: yup.string(),
  payable_amount: yup.string(),
  paid_amount: yup.string(),
  due_amount: yup.string(),
  delivery_charge: yup.string(),
  grand_total_amount: yup.string(),

  name: yup.string().required("Customer Name is a required field!"),
  email: yup.string().required("Customer Phone is a required field!"),
  // password: yup.string().required("Password is a required field!"),
  district: yup.string().required("Customer District is a required field!"),
  upazila: yup.string().required("Customer Upazila is a required field!"),
  address: yup.string().required("Customer Address is a required field!"),
});

const customerValidate = (values) => {
  let errors = {};

  if (!values.email) {
    errors.email = "Phone or Username is required!";
  } else if (/^[0-9\b]+$/.test(values.email) === false) {
    errors.email = "Only number!";
  } else if (values.email.length !== 11) {
    errors.email = "Mobile Number contains 11 digit!";
  }

  if (values.password) {
    if (values.password.length < 4) {
      errors.password = "Password is too short!";
    }
  }
  return errors;
};

const Cart = ({ aT, c_user }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const {
    cart,
    removeCart,
    clearCart,
    setIncrement,
    setDecrement,
    total_item,
    // ====
    total_price,
    total_discount,
    total_special_price,
    paid_amount,
  } = useCartContext();

  const {
    district,
    upazila,
    unpaginate_deliveryType,
    fetchDistrict,
    fetchUpazila,
    fetchUnpaginateDeliveryType,
  } = useApiContext();

  const [showOrderModal, setShowOrderModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  useEffect(() => {
    fetchUnpaginateDeliveryType();
    fetchDistrict();
    fetchUpazila();
  }, [fetchDistrict, fetchUnpaginateDeliveryType, fetchUpazila]);

  const isActiveDeliveryType =
    unpaginate_deliveryType &&
    unpaginate_deliveryType.filter((item) => item.status === true);

  const [deliveryPrice, setDeliveryPrice] = useState(0);
  const handleDelTypeChange = (e) => {
    const selectedDeliveryTypeId = parseInt(e.target.value); // Assuming delivery type IDs are integers

    // Find the selected delivery type from the unpaginate_delivery_type array
    const selectedDeliveryType = unpaginate_deliveryType.find(
      (item) => item.id === selectedDeliveryTypeId,
    );

    // Update the state with the selected delivery type's price
    if (selectedDeliveryType) {
      setDeliveryPrice(selectedDeliveryType.amount); // Update state with selected delivery type price
    } else {
      setDeliveryPrice(null); // Clear delivery price if no delivery type is selected
    }
  };

  const AddCustomerFunc = async (values) => {
    let formfield = new FormData();

    // Append individual fields
    formfield.append("name", values.name);
    formfield.append("email", values.email);
    formfield.append("password", values.password ? values.password : "123456");
    formfield.append("district", values.district ? values.district : "ABCXYZ");
    formfield.append("upazila", values.upazila ? values.upazila : "ABCXYZ");
    formfield.append("address", values.address);

    await axios({
      method: "POST",
      url: `${process.env.REACT_APP_BASE_URL}/custom_user/register/`,
      headers: {
        "Content-Type": "application/json; charset=UTF-8; text/plain",
      },
      data: formfield,
    })
      .then((response) => {
        const AddOrderFunc = async () => {
          let formfield = new FormData();

          values.total_item = total_item;
          values.total_amount = total_price;
          values.discount = total_discount;
          values.delivery_charge = deliveryPrice;
          values.payable_amount = total_special_price + Number(deliveryPrice);

          values.paid_amount = paid_amount;
          values.due_amount =
            total_special_price + Number(deliveryPrice) - paid_amount;

          values.grand_total_amount =
            total_special_price + Number(deliveryPrice);

          // Append individual fields
          formfield.append("customer", Number(response.data.id));
          formfield.append("delivery_type", Number(values.delivery_type));

          formfield.append(
            "payment_method",
            values.payment_method ? values.payment_method : "Cash On Delivery",
          );

          // Append Order_details as separate items in FormData
          cart.forEach((detail, index) => {
            formfield.append(
              `order_details[${index}][product]`,
              parseInt(detail.id.match(/\d+/)[0]),
            );
            formfield.append(`order_details[${index}][bdtRate]`, detail.price);
            formfield.append(
              `order_details[${index}][quantity]`,
              detail.amount,
            );
            formfield.append(
              `order_details[${index}][linePrice]`,
              detail.price * detail.amount,
            );
            // formfield.append(`order_details[${index}][size]`, detail.size);
            // formfield.append(`order_details[${index}][color]`, detail.color);
          });

          // Append individual fields
          formfield.append("total_item", Number(values.total_item));
          formfield.append("total_amount", Number(values.total_amount));
          formfield.append("discount", Number(values.discount));
          formfield.append("payable_amount", Number(values.payable_amount));
          formfield.append("paid_amount", Number(values.paid_amount));
          formfield.append("due_amount", Number(values.due_amount));
          formfield.append("delivery_charge", Number(values.delivery_charge));
          formfield.append(
            "grand_total_amount",
            Number(values.grand_total_amount),
          );

          await axios({
            method: "POST",
            url: `${process.env.REACT_APP_BASE_URL}/order/`,
            headers: {
              "Content-Type": "application/json; charset=UTF-8; text/plain",
            },
            data: formfield,
          })
            .then((response) => {
              setMsg(response.success, "Order is successfuly created...");
              setOrderSubmitted(true);
              // clearCart();
            })
            .catch((error) => {
              console.log(error);
            });
        };

        AddOrderFunc();
      })
      .catch((error) => {
        console.log(error);
        setMsg(error.response.data.email);
      });
  };

  const submitOrderForm = async (
    values,
    { setErrors, setSubmitting, resetForm },
  ) => {
    try {
      AddCustomerFunc(values);
      setSubmitting(false);
      handleShowModal();
      // resetForm();
    } catch (error) {
      setErrors({ error: error.message });
    }
  };

  const AddLoginOrderFunc = async (values) => {
    let formfield = new FormData();

    values.total_item = total_item;
    values.total_amount = total_price;
    values.discount = total_discount;
    values.delivery_charge = deliveryPrice;
    values.payable_amount = total_special_price + Number(deliveryPrice);

    values.paid_amount = paid_amount;
    values.due_amount =
      total_special_price + Number(deliveryPrice) - paid_amount;

    values.grand_total_amount = total_special_price + Number(deliveryPrice);

    // Append individual fields
    formfield.append("customer", c_user && c_user);
    formfield.append("delivery_type", Number(values.delivery_type));

    formfield.append(
      "payment_method",
      values.payment_method ? values.payment_method : "Cash On Delivery",
    );

    // Append Order_details as separate items in FormData
    cart.forEach((detail, index) => {
      formfield.append(
        `order_details[${index}][product]`,
        parseInt(detail.id.match(/\d+/)[0]),
      );
      formfield.append(`order_details[${index}][bdtRate]`, detail.price);
      formfield.append(`order_details[${index}][quantity]`, detail.amount);
      formfield.append(
        `order_details[${index}][linePrice]`,
        detail.price * detail.amount,
      );
      formfield.append(`order_details[${index}][size]`, detail.size);
      formfield.append(`order_details[${index}][color]`, detail.color);
    });

    // Append individual fields
    formfield.append("total_item", Number(values.total_item));
    formfield.append("total_amount", Number(values.total_amount));
    formfield.append("discount", Number(values.discount));
    formfield.append("payable_amount", Number(values.payable_amount));
    formfield.append("paid_amount", Number(values.paid_amount));
    formfield.append("due_amount", Number(values.due_amount));
    formfield.append("delivery_charge", Number(values.delivery_charge));
    formfield.append("grand_total_amount", Number(values.grand_total_amount));

    await axios({
      method: "POST",
      url: `${process.env.REACT_APP_BASE_URL}/order/`,
      headers: {
        "Content-Type": "application/json; charset=UTF-8; text/plain",
      },
      data: formfield,
    })
      .then((response) => {
        setMsg(response.success, "Order is successfuly created...");
        setOrderSubmitted(true);
        // clearCart();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const submitLoginOrderForm = async (
    values,
    { setErrors, setSubmitting, resetForm },
  ) => {
    try {
      AddLoginOrderFunc(values);
      setSubmitting(false);
      handleShowModal();
      // resetForm();
    } catch (error) {
      setErrors({ error: error.message });
    }
  };

  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedUpazila, setSelectedUpazila] = useState("");

  const handleDistrictChange = (e) => {
    const selectedDistrictName = e.target.value;
    setSelectedDistrict(
      district.find((district) => district.name === selectedDistrictName),
    );
    setSelectedUpazila("");
  };

  const handleUpazilaChange = (e) => {
    const selectedUpazilaName = e.target.value;
    setSelectedUpazila(
      upazila.find((upazila) => upazila.name === selectedUpazilaName),
    );
  };

  const [showModal, setShowModal] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleShowModal = () => {
    setShowModal(true);
  };

  const handleModalClick = () => {
    handleCloseModal();
    navigate(aT ? "/profile" : "/"); // assuming you have a `navigate` function from React Router
    window.location.reload(false);
  };

  return (
    <Wrapper>
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/bg/breadcumb-bg.png')",
          padding: "30px 0",
        }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title fs-4 fw-normal">কার্ট</h1>
            <div className="breadcumb-menu-wrap">
              <div className="breadcumb-menu">
                <span>
                  <Link className="fw-normal" to="/">
                    হোম
                  </Link>
                </span>
                <span className="fw-normal" style={{ color: "#FF3333" }}>
                  কার্ট
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="vs-cart-wrapper space-top space-extra-bottom">
        {/* <div className="container"> */}
        <div className="container-fluid">
          <Formik
            initialValues={initialValues}
            validationSchema={aT ? schema : customerSchema}
            validate={aT ? validate : customerValidate}
            onSubmit={aT ? submitLoginOrderForm : submitOrderForm}
          >
            {({
              handleSubmit,
              handleChange,
              isSubmitting,
              values,
              errors,
              touched,
            }) => (
              <FormikForm noValidate onSubmit={(e) => handleSubmit(e)}>
                <div className="">
                  <div className="woocommerce-notices-wrapper">
                    {/* <div className="woocommerce-message">Shipping costs updated.</div> */}
                    <div className="woocommerce-message text-center">
                      Checkout Summary
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-lg-7 col-md-12 cl-sm-12">
                      <div className="woocommerce-cart-form">
                        <table className="cart_table">
                          <thead>
                            <tr>
                              <th className="cart-col-image fw-normal">
                                Image
                              </th>
                              <th className="cart-col-productname fw-normal">
                                Book Name
                              </th>
                              <th className="cart-col-price fw-normal">
                                Price
                              </th>
                              <th className="cart-col-quantity fw-normal">
                                Quantity
                              </th>
                              <th className="cart-col-total fw-normal">
                                Total
                              </th>
                              <th
                                className="cart-col-remove fw-normal text-danger"
                                style={{ cursor: "pointer" }}
                                onClick={clearCart}
                              >
                                Remove Cart
                              </th>
                            </tr>
                          </thead>

                          <tbody>
                            {cart.length > 0 ? (
                              cart.map((item) => (
                                <tr key={item.id} className="cart_item">
                                  {/* IMAGE */}
                                  <td data-title="Product">
                                    <Link
                                      className="cart-productimage"
                                      to="/books"
                                    >
                                      <img
                                        width="100"
                                        height="95"
                                        src={item.image}
                                        alt={item.name}
                                      />
                                    </Link>
                                  </td>

                                  {/* NAME */}
                                  <td data-title="Name">
                                    <Link
                                      className="cart-productname fw-normal"
                                      to="/shop"
                                    >
                                      {item.name}
                                    </Link>
                                  </td>

                                  {/* PRICE */}
                                  <td data-title="Price">
                                    <span className="amount fw-normal">
                                      <bdi>
                                        <span>৳</span>
                                        {Number(
                                          item.sPrice || 0,
                                        ).toLocaleString("bn-BD")}
                                      </bdi>
                                    </span>
                                  </td>

                                  {/* QUANTITY */}
                                  <td data-title="Quantity">
                                    <div className="quantity style2">
                                      <div className="quantity__field quantity-container">
                                        <div className="quantity__buttons">
                                          <button
                                            type="button"
                                            className="quantity-plus qty-btn"
                                            onClick={() =>
                                              setIncrement(item.id)
                                            }
                                          >
                                            <i className="fal fa-plus"></i>
                                          </button>

                                          <input
                                            type="text"
                                            className="qty-input fw-normal"
                                            // value={item.amount}
                                            value={convertToBanglaNumber(
                                              item.amount,
                                            )}
                                            readOnly
                                          />

                                          <button
                                            type="button"
                                            className="quantity-minus qty-btn"
                                            onClick={() =>
                                              setDecrement(item.id)
                                            }
                                          >
                                            <i className="fal fa-minus"></i>
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </td>

                                  {/* TOTAL */}
                                  <td data-title="Total">
                                    <span className="amount fw-normal">
                                      <bdi>
                                        <span>৳</span>
                                        {Number(
                                          item.sPrice * item.amount || 0,
                                        ).toLocaleString("bn-BD")}
                                      </bdi>
                                    </span>
                                  </td>

                                  {/* REMOVE */}
                                  <td data-title="Remove">
                                    <button
                                      type="button"
                                      onClick={() => removeCart(item.id)}
                                      className="remove border-0 bg-transparent"
                                    >
                                      <i
                                        className="fal fa-trash-alt"
                                        style={{ color: "#FF3333" }}
                                      ></i>
                                    </button>
                                  </td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td
                                  colSpan="6"
                                  className="text-center py-4 fs-2 text-danger"
                                >
                                  Cart is empty
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="col-lg-5 col-md-12 cl-sm-12">
                      <table className="cart_totals">
                        <tbody>
                          <tr className="shipping fw-normal">
                            <td
                              data-title="Shipping and Handling w-100"
                              colSpan="2"
                              style={{ width: "100%" }}
                            >
                              <p className="woocommerce-shipping-destination fw-normal fs-6">
                                Shipping options will be updated during
                                checkout.
                              </p>

                              <div>
                                <Link
                                  to="#"
                                  className="shipping-calculator-button fw-normal mb-4"
                                >
                                  বিলিং তথ্য
                                </Link>
                                {aT ? (
                                  ""
                                ) : (
                                  <>
                                    <div className="shipping-calculator-form">
                                      {/* ===== Name + Phone ===== */}
                                      <div className="row">
                                        <div className="col-md-6">
                                          <div className="form-row">
                                            <Form.Group className="form-group mb-3">
                                              <Form.Label>
                                                Customer Name
                                                <span className="text-danger">
                                                  *
                                                </span>
                                              </Form.Label>
                                              <InputGroup hasValidation>
                                                <Form.Control
                                                  type="text"
                                                  name="name"
                                                  id="name"
                                                  value={values.name}
                                                  onChange={handleChange}
                                                  isInvalid={
                                                    !!touched.name &&
                                                    !!errors.name
                                                  }
                                                  isValid={
                                                    touched.name && !errors.name
                                                  }
                                                  className="form-control my-0"
                                                />
                                                <Form.Control.Feedback
                                                  type="invalid"
                                                  className="error_fww"
                                                >
                                                  {errors.name}
                                                </Form.Control.Feedback>
                                              </InputGroup>
                                            </Form.Group>
                                          </div>
                                        </div>

                                        <div className="col-md-6">
                                          <div className="form-row">
                                            <Form.Group className="form-group mb-3">
                                              <Form.Label>
                                                Phone
                                                <span className="text-danger">
                                                  *
                                                </span>
                                              </Form.Label>
                                              <InputGroup hasValidation>
                                                <Form.Control
                                                  type="text"
                                                  name="email"
                                                  id="email"
                                                  value={values.email}
                                                  onChange={handleChange}
                                                  isInvalid={
                                                    !!touched.email &&
                                                    !!errors.email
                                                  }
                                                  isValid={
                                                    touched.email &&
                                                    !errors.email
                                                  }
                                                  className="form-control my-0"
                                                />
                                                <Form.Control.Feedback
                                                  type="invalid"
                                                  className="error_fww"
                                                >
                                                  {errors.email}
                                                </Form.Control.Feedback>
                                              </InputGroup>
                                            </Form.Group>
                                          </div>
                                        </div>
                                      </div>

                                      {/* ===== District + Upazila ===== */}
                                      <div className="row ">
                                        <div className="col-md-6">
                                          <div className="form-row">
                                            <Form.Group className="form-group mb-3">
                                              <Form.Label>
                                                District
                                                <span className="text-danger">
                                                  *
                                                </span>
                                              </Form.Label>
                                              <InputGroup hasValidation>
                                                <Form.Select
                                                  name="district"
                                                  id="district"
                                                  value={
                                                    selectedDistrict
                                                      ? selectedDistrict.name
                                                      : ""
                                                  }
                                                  onChange={(e) => {
                                                    handleChange(e);
                                                    handleDistrictChange(e);
                                                  }}
                                                  isInvalid={
                                                    !!touched.district &&
                                                    !!errors.district
                                                  }
                                                  isValid={
                                                    touched.district &&
                                                    !errors.district
                                                  }
                                                  className="form-control my-0"
                                                >
                                                  <option value="">
                                                    Select
                                                  </option>
                                                  {district &&
                                                    district.map((d, i) => {
                                                      return (
                                                        <option
                                                          value={d.name}
                                                          key={i}
                                                        >
                                                          {d.name}-{d.bn_name}
                                                        </option>
                                                      );
                                                    })}
                                                </Form.Select>
                                                <Form.Control.Feedback
                                                  type="invalid"
                                                  className="error_fww"
                                                >
                                                  {errors.district}
                                                </Form.Control.Feedback>
                                              </InputGroup>
                                            </Form.Group>
                                          </div>
                                        </div>

                                        <div className="col-md-6">
                                          <div className="form-row">
                                            <Form.Group className="form-group mb-3">
                                              <Form.Label>
                                                Upazila
                                                <span className="text-danger">
                                                  *
                                                </span>
                                              </Form.Label>
                                              <InputGroup hasValidation>
                                                <Form.Select
                                                  name="upazila"
                                                  id="upazila"
                                                  value={
                                                    selectedUpazila
                                                      ? selectedUpazila.name
                                                      : ""
                                                  }
                                                  onChange={(e) => {
                                                    handleChange(e);
                                                    handleUpazilaChange(e);
                                                  }}
                                                  isInvalid={
                                                    !!touched.upazila &&
                                                    !!errors.upazila
                                                  }
                                                  isValid={
                                                    touched.upazila &&
                                                    !errors.upazila
                                                  }
                                                  className="form-control my-0"
                                                >
                                                  <option value="">
                                                    Select
                                                  </option>
                                                  {upazila &&
                                                    upazila
                                                      .filter(
                                                        (upazila) =>
                                                          upazila.district ===
                                                          (selectedDistrict
                                                            ? selectedDistrict.id
                                                            : null),
                                                      )
                                                      .map((upazila) => {
                                                        return (
                                                          <option
                                                            key={upazila.id}
                                                            value={upazila.name}
                                                          >
                                                            {upazila.name}-
                                                            {upazila.bn_name}
                                                          </option>
                                                        );
                                                      })}
                                                </Form.Select>
                                                <Form.Control.Feedback
                                                  type="invalid"
                                                  className="error_fww"
                                                >
                                                  {errors.upazila}
                                                </Form.Control.Feedback>
                                              </InputGroup>
                                            </Form.Group>
                                          </div>
                                        </div>
                                      </div>

                                      {/* ===== Address + Password ===== */}
                                      <div className="row">
                                        <div className="col-md-6 mb-2">
                                          <div className="form-row">
                                            <Form.Group className="form-group mb-3">
                                              <Form.Label>
                                                Customer Address
                                                <span className="text-danger">
                                                  *
                                                </span>
                                              </Form.Label>
                                              <InputGroup hasValidation>
                                                <Form.Control
                                                  as="textarea"
                                                  name="address"
                                                  id="address"
                                                  value={values.address}
                                                  onChange={handleChange}
                                                  isInvalid={
                                                    !!touched.address &&
                                                    !!errors.address
                                                  }
                                                  isValid={
                                                    touched.address &&
                                                    !errors.address
                                                  }
                                                  className="form-control my-0"
                                                />
                                                <Form.Control.Feedback
                                                  type="invalid"
                                                  className="error_fww"
                                                >
                                                  {errors.address}
                                                </Form.Control.Feedback>
                                              </InputGroup>
                                            </Form.Group>
                                          </div>
                                        </div>

                                        <div className="col-md-6 mb-2">
                                          <div className="form-row">
                                            <Form.Group className="form-group mb-3">
                                              <Form.Label>
                                                Password
                                                <span className="text-danger">
                                                  *
                                                </span>
                                              </Form.Label>

                                              <InputGroup
                                                hasValidation
                                                className="password-input-group"
                                              >
                                                <Form.Control
                                                  type={
                                                    showPassword
                                                      ? "text"
                                                      : "password"
                                                  }
                                                  name="password"
                                                  id="password"
                                                  value={values.password}
                                                  onChange={handleChange}
                                                  isInvalid={
                                                    !!touched.password &&
                                                    !!errors.password
                                                  }
                                                  isValid={
                                                    touched.password &&
                                                    !errors.password
                                                  }
                                                  className="form-control my-0"
                                                  autoComplete="on"
                                                />

                                                <span
                                                  className="password-eye-icon"
                                                  onClick={() =>
                                                    setShowPassword(
                                                      (prev) => !prev,
                                                    )
                                                  }
                                                >
                                                  {showPassword ? (
                                                    <FaEyeSlash />
                                                  ) : (
                                                    <FaEye />
                                                  )}
                                                </span>

                                                <Form.Control.Feedback
                                                  type="invalid"
                                                  className="error_fww"
                                                >
                                                  {errors.password}
                                                </Form.Control.Feedback>
                                              </InputGroup>
                                            </Form.Group>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </>
                                )}

                                {/* ====== Delivery Type ====== */}
                                <div className="form-row delivery_type mb-4">
                                  {/* <label className="form-label fw-normal mb-0">
                                    Delivery Type
                                  </label>
                                  <select
                                    className="form-select"
                                    style={{
                                      border: "1px solid #ff3333",
                                      backgroundColor: "#f8ebe5",
                                      color: "#333",
                                      boxShadow: "none",
                                      cursor: "pointer",
                                      borderRadius: "6px",
                                      fontFamily: "sans-serif",
                                    }}
                                    value={shippingCost}
                                    onChange={(e) =>
                                      setShippingCost(Number(e.target.value))
                                    }
                                  >
                                    <option value={60}>Inside Dhaka</option>
                                    <option value={120}>Outside Dhaka</option>
                                  </select> */}

                                  <Form.Group className="form-group">
                                    <Form.Label>
                                      Delivery Type<span></span>
                                    </Form.Label>
                                    <InputGroup hasValidation>
                                      <Form.Select
                                        style={{
                                          border: "1px solid #ff3333",
                                          backgroundColor: "#f8ebe5",
                                          color: "#333",
                                          boxShadow: "none",
                                          cursor: "pointer",
                                          borderRadius: "6px",
                                          fontFamily: "sans-serif",
                                        }}
                                        name="delivery_type"
                                        id="delivery_type"
                                        value={values.delivery_type}
                                        onChange={(e) => {
                                          handleChange(e);
                                          handleDelTypeChange(e);
                                        }}
                                        isInvalid={
                                          !!touched.delivery_type &&
                                          !!errors.delivery_type
                                        }
                                        isValid={
                                          touched.delivery_type &&
                                          !errors.delivery_type
                                        }
                                        className="form-control"
                                      >
                                        <option value="">Select</option>
                                        {isActiveDeliveryType &&
                                          isActiveDeliveryType.map((item) => {
                                            return (
                                              <option
                                                key={item.id}
                                                value={item.id}
                                              >
                                                {item.name}&nbsp;-&nbsp;
                                                {/* {item.amount}
                                                &nbsp;Tk */}
                                                {Number(
                                                  item.amount,
                                                ).toLocaleString("bn-BD")}
                                                ৳
                                              </option>
                                            );
                                          })}
                                      </Form.Select>
                                      <Form.Control.Feedback
                                        type="invalid"
                                        className="error_fww"
                                      >
                                        {errors.delivery_type}
                                      </Form.Control.Feedback>
                                    </InputGroup>
                                  </Form.Group>
                                </div>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                        {/* <h2 className="fs-5">Checkout Summary</h2> */}

                        {/* ===== CART SUMMARY CALCULATION ===== */}
                        <tfoot>
                          {/* ===== SUB TOTAL ===== */}
                          <tr className="order-total">
                            <td className="fw-normal">
                              Sub Total{" "}
                              <span className="amount fw-normal">
                                <bdi style={{ color: "#FF3333" }}>
                                  (&nbsp;{convertToBanglaNumber(total_item)}
                                  &nbsp;)
                                </bdi>
                              </span>{" "}
                              <span className="fw-bold">:</span>
                            </td>

                            <td data-title="Sub Total">
                              <strong>
                                <span className="amount fw-normal">
                                  <bdi style={{ color: "#FF3333" }}>
                                    <span>৳</span>{" "}
                                    {total_price.toLocaleString("bn-BD")}
                                  </bdi>
                                </span>
                              </strong>
                            </td>
                          </tr>
                          {/* ===== DISCOUNT ===== */}
                          {/* <tr className="order-total">
                            <td className="fw-normal">
                              Discount <span className="fw-bold">:</span>
                            </td>

                            <td data-title="Discount">
                              <strong>
                                <span className="amount fw-normal">
                                  <bdi style={{ color: "#FF3333" }}>
                                    <span>৳</span>{" "}
                                    {total_discount.toLocaleString("bn-BD")}
                                  </bdi>
                                </span>
                              </strong>
                            </td>
                          </tr> */}
                          {/* ===== DELIVERY CHARGE ===== */}
                          <tr className="shipping-total">
                            <td className="fw-normal">
                              Delivery Charge <span className="fw-bold">:</span>
                            </td>

                            <td data-title="Shipping">
                              <strong>
                                <span className="amount fw-normal">
                                  <bdi style={{ color: "#FF3333" }}>
                                    <span>৳</span>{" "}
                                    {Number(deliveryPrice).toLocaleString(
                                      "bn-BD",
                                    )}
                                  </bdi>
                                </span>
                              </strong>
                            </td>
                          </tr>
                          {/* ===== PAYABLE AMOUNT ===== */}
                          {/* <tr className="order-total">
                            <td className="fw-normal">
                              Payable Amount <span className="fw-bold">:</span>
                            </td>

                            <td data-title="Payable Amount">
                              <strong>
                                <span className="amount fw-normal">
                                  <bdi style={{ color: "#FF3333" }}>
                                    <span>৳</span>{" "}
                                    {payableAmount.toLocaleString("bn-BD")}
                                    {total_special_price +
                                      Number(deliveryPrice).toLocaleString(
                                        "bn-BD",
                                      )}
                                  </bdi>
                                </span>
                              </strong>
                            </td>
                          </tr> */}
                          {/* ===== PAID AMOUNT ===== */}
                          {/* <tr className="order-total">
                            <td className="fw-normal">
                              Paid Amount <span className="fw-bold">:</span>
                            </td>

                            <td data-title="Paid Amount">
                              <strong>
                                <span className="amount fw-normal">
                                  <bdi style={{ color: "#FF3333" }}>
                                    <span>৳</span>{" "}
                                    {paid_amount.toLocaleString("bn-BD")}
                                  </bdi>
                                </span>
                              </strong>
                            </td>
                          </tr> */}
                          {/* ===== DUE AMOUNT ===== */}
                          {/* <tr className="order-total">
                            <td className="fw-normal">
                              Due Amount <span className="fw-bold">:</span>
                            </td>

                            <td data-title="Due Amount">
                              <strong>
                                <span className="amount fw-normal">
                                  <bdi style={{ color: "#FF3333" }}>
                                    <span>৳</span>{" "}
                                    {dueAmount.toLocaleString("bn-BD")}
                                    {total_special_price +
                                      Number(deliveryPrice) -
                                      paid_amount.toLocaleString("bn-BD")}
                                  </bdi>
                                </span>
                              </strong>
                            </td>
                          </tr> */}
                          {/* ===== TOTAL ===== */}
                          <tr className="order-total">
                            <td className="fw-normal">
                              Total <span className="fw-bold">:</span>
                            </td>

                            <td data-title="Total">
                              <strong>
                                <span className="amount fw-normal">
                                  <bdi style={{ color: "#FF3333" }}>
                                    <span>৳</span>{" "}
                                    {/* {total.toLocaleString("bn-BD")} */}
                                    {(
                                      Number(total_price) +
                                      Number(deliveryPrice)
                                    ).toLocaleString("bn-BD")}
                                    {/* {total_special_price + Number(deliveryPrice)} */}
                                  </bdi>
                                </span>
                              </strong>
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>

                  <div className="d-flex justify-content-end mt-3">
                    <button
                      className="vs-btn fw-normal fs-5 border-0"
                      onClick={() => setShowOrderModal(true)}
                      disabled={isSubmitting}
                      type="submit"
                    >
                      {/* চেকআউট */}
                      অর্ডার কনফার্ম করুন
                    </button>
                  </div>

                  {/* ===== ORDER SUMMARY MODAL ===== */}
                  {orderSubmitted && showOrderModal && (
                    <div
                      className="order-modal-overlay"
                      onClick={() => setShowOrderModal(false)}
                    >
                      <div
                        className="order-modal"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          className="order-modal-close"
                          onClick={() => setShowOrderModal(false)}
                        >
                          ×
                        </button>

                        <div className="order-modal-icon">
                          <i className="fas fa-check"></i>
                        </div>

                        <h2 className="fs-4">আলহামদুলিল্লাহ আপনার অর্ডারটি</h2>
                        <h2 className="fs-5">সফলভাবে গ্রহণ করা হয়েছে</h2>

                        <p className="order-success-message">
                          আমাদের উপর আস্থা রাখার জন্য আপনাকে অসংখ্য ধন্যবাদ।
                          আমাদের প্রতিনিধি খুব শীঘ্রই কল করে আপনার অর্ডারটি
                          কনফার্ম করবেন। অনুগ্রহ করে ফোনটি সাথে রাখুন।
                        </p>

                        {/* ====== BOOK LIST ====== */}
                        <div className="order-summary-list d-none">
                          {cart.length > 0 ? (
                            cart.map((item) => (
                              <div className="order-summary-item" key={item.id}>
                                <div className="order-item-image">
                                  <img src={item.image} alt={item.name} />
                                </div>

                                <div className="order-item-info">
                                  <h4>{item.name}</h4>

                                  <span>
                                    {convertToBanglaNumber(item.amount)} × ৳
                                    {Number(item.sPrice || 0).toLocaleString(
                                      "bn-BD",
                                    )}
                                  </span>
                                </div>

                                <div className="order-item-total">
                                  ৳
                                  {Number(
                                    Number(item.sPrice || 0) *
                                      Number(item.amount || 0),
                                  ).toLocaleString("bn-BD")}
                                </div>
                              </div>
                            ))
                          ) : (
                            <p className="text-danger text-center">
                              আপনার কার্ট খালি।
                            </p>
                          )}
                        </div>

                        {/* ====== PAYMENT METHOD ====== */}
                        <div className="order-payment-method mt-3 text-start">
                          <h4 className="mb-2 fs-6 fw-medium">
                            Payment Method
                          </h4>

                          <select
                            className="form-select"
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            style={{
                              backgroundColor: "#F8EBE5",
                              color: "#2e4a5b",
                              fontFamily: "Arial, sans-serif",
                            }}
                          >
                            <option value="Cash on Delivery">
                              Cash on Delivery
                            </option>
                          </select>
                        </div>

                        <Link
                          to="/profile"
                          className="vs-btn order-ok-button border-0"
                          onClick={() => setShowOrderModal(false)}
                        >
                          Okay
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                <p
                  style={{
                    marginTop: "10px",
                    textAlign: "center",
                    color: "red",
                    fontSize: "15px",
                    textTransform: "capitalize",
                  }}
                >
                  {msg}
                </p>
                {/* {orderSubmitted && renderOrderSummaryModal()} */}
              </FormikForm>
            )}
          </Formik>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .woocommerce-notices-wrapper .woocommerce-message {
    background-color: #ff3333 !important;
  }

  .cart_table .cart-productname:hover {
    color: #ff3333 !important;
  }

  .quantity.style2 .qty-btn {
    border: 1px solid #ff3333 !important;
  }

  .quantity.style2 .qty-btn:hover {
    background-color: #ff3333 !important;
  }

  .cart_table .qty-input {
    border: 1px solid #ff3333 !important;
  }

  .quantity .qty-input:focus {
    background-color: #ff3333;
    color: #fff;
  }

  .cart_totals .shipping-calculator-button {
    color: #ff3333;
  }

  .cart_totals th:first-child,
  .cart_totals td:first-child {
    width: 25% !important;
    font-size: 15px !important;
    /* background-color: var(--body-color);
    font-weight: 700;
    font-size: 16px;
    color: var(--title-color); */
  }

  /* .cart_totals th,
  .cart_totals td {
    padding: 20px 20px;
    padding: 5px 5px !important;
    font-size: 15px !important;
  } */
  .cart_totals td {
    width: 100% !important;
    font-size: 15px !important;
    padding: 5px 5px !important;
  }

  /* ===== BILLING FORM DESIGN ===== */
  .shipping-calculator-form .form-label {
    display: block;
    margin-bottom: 6px;
    font-family: Arial, sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: #2e4a5b;
  }

  .shipping-calculator-form .form-control,
  .shipping-calculator-form .form-select {
    width: 100%;
    min-height: 40px !important;
    border: 1px solid #ff3333 !important;
    border-radius: 5px;
    background-color: #f8ebe5 !important;
    color: #333 !important;
    font-family: Arial, sans-serif !important;
    font-size: 14px;
    box-shadow: none !important;
  }

  .shipping-calculator-form .form-select,
  .shipping-calculator-form .form-control {
    height: 42px !important;
  }

  select,
  .form-control,
  .form-select,
  textarea,
  input {
    height: 42px;
  }

  .shipping-calculator-form .form-control::placeholder {
    color: #777;
    opacity: 1;
  }

  .shipping-calculator-form .form-control:focus,
  .shipping-calculator-form .form-select:focus {
    border-color: #ff3333 !important;
    background-color: #f8ebe5 !important;
    box-shadow: none !important;
    outline: none;
  }

  .order-total,
  .shipping-total {
    font-family: Arial, sans-serif !important;
  }
  /* ===== ORDER SUMMARY MODAL ===== */
  .order-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.65);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    z-index: 999999;
    overflow-y: auto;
  }

  /* ===== MODAL ===== */
  .order-modal {
    position: relative;
    width: 520px;
    max-width: 100%;
    max-height: 90vh;
    background: #ffffff;
    border-radius: 15px;
    padding: 35px;
    text-align: center;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    overflow-y: auto;
    animation: orderModalShow 0.3s ease;
  }

  /* ===== CLOSE BUTTON ===== */
  .order-modal-close {
    position: absolute;
    top: 12px;
    right: 15px;
    width: 35px;
    height: 35px;
    border: none;
    background: transparent;
    color: #555;
    font-size: 30px;
    line-height: 30px;
    cursor: pointer;
    transition: 0.3s;
  }

  .order-modal-close:hover {
    color: #ff3333;

    transform: rotate(90deg);
  }

  /* ===== SUCCESS ICON ===== */
  .order-modal-icon {
    width: 65px;
    height: 65px;
    margin: 0 auto 15px;
    border-radius: 50%;
    background: #ff3333;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .order-modal-icon i {
    font-size: 28px;
    color: #ffffff;
  }

  /* ===== TITLE ===== */
  .order-modal h2 {
    margin: 0;
    margin-bottom: 5px;
    font-size: 27px;
    font-weight: 500;
    color: #222;
  }

  .order-success-message {
    margin: 0 0 20px;
    color: #777;
    font-size: 16px;
  }

  /* ===== BOOK LIST ===== */
  .order-summary-list {
    width: 100%;
    margin-top: 15px;
    border: 1px solid #eeeeee;
    border-radius: 8px;
    overflow: hidden;
    text-align: left;
  }

  /* ===== SINGLE BOOK ===== */
  .order-summary-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border-bottom: 1px solid #eeeeee;
  }

  .order-summary-item:last-child {
    border-bottom: none;
  }

  /* ===== BOOK IMAGE ===== */
  .order-item-image {
    width: 55px;
    min-width: 55px;
    height: 65px;
    overflow: hidden;
    border-radius: 5px;
  }

  .order-item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* ===== BOOK INFO ===== */
  .order-item-info {
    flex: 1;
    min-width: 0;
  }

  .order-item-info h4 {
    margin: 0 0 5px;
    font-size: 15px;
    font-weight: 500;
    color: #222;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .order-item-info span {
    font-size: 14px;
    color: #777;
  }

  /* ===== ITEM TOTAL ===== */
  .order-item-total {
    font-size: 15px;
    font-weight: 500;
    color: #ff3333;
    white-space: nowrap;
  }

  /* ===== TOTAL SECTION ===== */
  .order-summary-totals {
    font-family: Arial, sans-serif;
    margin-top: 20px;
    border-top: 1px solid #eeeeee;
    padding-top: 10px;
  }

  /* ===== SUMMARY ROW ===== */
  .summary-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 0;
    font-size: 12px;
    color: #555;
  }

  .summary-row strong {
    color: #ff3333;
    font-weight: 500;
  }

  /* ===== GRAND TOTAL ===== */
  .summary-grand-total {
    margin-top: 5px;
    padding-top: 12px;
    border-top: 1px dashed #dddddd;
    font-size: 14px;
    color: #222;
  }

  .summary-grand-total strong {
    font-size: 15px;
    color: #ff3333;
  }

  /* ===== OKAY BUTTON ===== */
  .order-ok-button {
    margin-top: 20px;
    min-width: 120px;
    border-radius: 5px;
    background: #ff3333;
    color: #ffffff;
    padding: 10px 25px;
    transition: all 0.3s ease;
  }

  .order-ok-button:hover {
    background: #222;
    color: #ffffff;
  }

  /* ===== ANIMATION ===== */
  @keyframes orderModalShow {
    from {
      opacity: 0;

      transform: translateY(-20px) scale(0.95);
    }

    to {
      opacity: 1;

      transform: translateY(0) scale(1);
    }
  }

  .shipping-calculator-form textarea.form-control {
    height: 60px !important;
    min-height: 60px !important;
  }

  /* ===== Password icon ===== */
  .password-input-group {
    position: relative;
  }
  .password-input-group .form-control {
    padding-right: 42px;
  }
  .password-eye-icon {
    position: absolute;
    right: 13px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    cursor: pointer;
    color: #777;
    font-size: 16px;
    display: flex;
    align-items: center;
  }
  .password-eye-icon:hover {
    color: #ff0000;
  }

  .error_fww {
    font-family: Arial, sans-serif !important;
  }

  /* ===== MOBILE ===== */
  @media (max-width: 576px) {
    .order-modal-overlay {
      padding: 12px;
    }

    .order-modal {
      width: 100%;
      max-height: 92vh;
      padding: 30px 18px 25px;
    }

    .order-modal h2 {
      font-size: 23px;
    }

    .order-modal-icon {
      width: 55px;
      height: 55px;
    }

    .order-modal-icon i {
      font-size: 24px;
    }

    .order-summary-item {
      gap: 8px;
      padding: 10px;
    }

    .order-item-image {
      width: 48px;
      min-width: 48px;
      height: 58px;
    }

    .order-item-info h4 {
      font-size: 14px;
    }

    .order-item-info span {
      font-size: 12px;
    }

    .order-item-total {
      font-size: 13px;
    }
  }
`;

export default Cart;
