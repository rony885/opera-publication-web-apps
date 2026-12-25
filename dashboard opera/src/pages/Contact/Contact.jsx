import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import { PiCaretLineLeftBold, PiCaretLineRightBold } from "react-icons/pi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "@iconify-icon/react";
import Tooltip from "@mui/material/Tooltip";

import axios from "axios";
import { useApiContext } from "../../context/ApiContext";

const Contact = () => {
  const [item, setItem] = useState({});
  const [receivedId, setReceivedId] = useState(null);

  const {
    contact,
    fetchContact,
    // handleApiPageChange,
    // handleApiItemPerPageChange,
    // handleApiSearchItemChange,
    // resetPagination,
  } = useApiContext();

  // console.log("contact", contact);
  useEffect(() => {
    fetchContact();
  }, [fetchContact]);

  // console.log(contact);

  const getContact = async (id) => {
    const { data } = await axios.get(
      `${process.env.REACT_APP_BASE_URL}/contact_api/unpaginate_contact/${id}/`,
    );
    setItem(data);
  };

  // delete
  const getId = (id) => {
    setReceivedId(id);
  };

  const deleteContact = async (id) => {
    await axios.delete(
      `${process.env.REACT_APP_BASE_URL}/contact_api/unpaginate_contact/${id}/`,
    );
    window.location.reload(false);
  };

  return (
    <div className="page-content">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xl-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center gap-1 mb-3">
                <h4
                  className="card-title flex-grow-1 fs-4 fw-normal"
                  style={{ fontFamily: "Chayalipi" }}
                >
                  <Link to="/">ড্যাশবোর্ড</Link> | যোগাযোগ লিস্ট
                </h4>
              </div>

              <div>
                <div className="table-responsive px-2">
                  <input
                    type="search"
                    className="form-control mb-1"
                    placeholder="Search..."
                  />

                  <table className="table align-middle mb-0 table-hover table-centered">
                    <thead className="bg-light-subtle">
                      <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Subject</th>
                        <th>Phone</th>
                        <th>Messsage</th>
                        <th className="text-end">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contact === 0 ? (
                        <tr>
                          <td colSpan="7" className="text-center">
                            No data found
                          </td>
                        </tr>
                      ) : (
                        contact.map((item, index) => {
                          return (
                            <tr key={item.id}>
                              <td>{index + 1}</td>
                              <td>{item.name}</td>
                              <td>{item.email}</td>
                              <td>{item && item.subject.slice(0, 20)}</td>
                              <td>{item.phone}</td>
                              <td>{item && item.message.slice(0, 20)}</td>

                              {/* <td className="text-end">
                                <div className="d-flex gap-2 justify-content-end">
                                  <button
                                    className="btn btn-light btn-sm"
                                    data-bs-toggle="modal"
                                    data-bs-target="#ContactViewModal"
                                    type="button"
                                    onClick={() => getContact(item.id)}
                                  >
                                    <iconify-icon
                                      icon="solar:eye-broken"
                                      className="align-middle fs-18"
                                    ></iconify-icon>
                                  </button>
                                </div>

                                <Tooltip title="Delete" arrow>
                                  <button className="btn btn-soft-danger btn-sm">
                                    <iconify-icon
                                      icon="solar:trash-bin-minimalistic-2-broken"
                                      className="align-middle fs-18"
                                      data-bs-toggle="modal"
                                      data-bs-target="#deleteModal"
                                      type="button"
                                      onClick={() => getId(item.id)}
                                    ></iconify-icon>
                                  </button>
                                </Tooltip>
                              </td> */}

                              <td>
                                <div className="d-flex gap-2 justify-content-end align-items-center">
                                  <Tooltip title="View" arrow>
                                    <button
                                      className="btn btn-light btn-sm"
                                      data-bs-toggle="modal"
                                      data-bs-target="#ContactViewModal"
                                      type="button"
                                      onClick={() => getContact(item.id)}
                                    >
                                      <iconify-icon
                                        icon="solar:eye-broken"
                                        className="align-middle fs-18"
                                      ></iconify-icon>
                                    </button>
                                  </Tooltip>

                                  <Tooltip title="Delete" arrow>
                                    <button className="btn btn-soft-danger btn-sm">
                                      <iconify-icon
                                        icon="solar:trash-bin-minimalistic-2-broken"
                                        className="align-middle fs-18"
                                        data-bs-toggle="modal"
                                        data-bs-target="#deleteModal"
                                        type="button"
                                        onClick={() => getId(item.id)}
                                      ></iconify-icon>
                                    </button>
                                  </Tooltip>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card-footer border-top">
                <div className="pagination d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <span className="pagination_text">Rows per page :</span>
                    <div className="ms-2">
                      <select
                        aria-label="Rows per page :"
                        className="form-select fs-6"
                        style={{ width: "80px" }}
                        // defaultValue={itemsPerPage}
                        // onChange={handleItemsPerPageChange}
                      >
                        <option defaultValue="10">10</option>
                        <option defaultValue="20">20</option>
                        <option defaultValue="30">30</option>
                        <option defaultValue="50">50</option>
                      </select>
                    </div>
                  </div>
                  <span className="pagination-info">
                    {/* {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, count)}{" "} */}
                    of&nbsp;
                    {/* {count} (Total Page{totalPages > 1 && "s"} : {totalPages}) */}
                  </span>
                  <div className="pagination-buttons d-flex gap-1">
                    <button
                      type="button"
                      aria-label="First Page"
                      className="btn btn-link page-link"
                      //   onClick={() => handlePageChange(1)}
                      //   disabled={currentPage === 1}
                    >
                      <PiCaretLineLeftBold />
                    </button>
                    <button
                      type="button"
                      aria-label="Previous Page"
                      className="btn btn-link page-link"
                      //   onClick={() => handlePageChange(currentPage - 1)}
                      //   disabled={currentPage === 1}
                    >
                      <FaChevronLeft />
                    </button>
                    <button
                      type="button"
                      aria-label="Next Page"
                      className="btn btn-link page-link"
                      //   onClick={() => handlePageChange(currentPage + 1)}
                      //   disabled={currentPage === totalPages}
                    >
                      <FaChevronRight />
                    </button>
                    <button
                      type="button"
                      aria-label="Last Page"
                      className="btn btn-link page-link"
                      //   onClick={() => handlePageChange(totalPages)}
                      //   disabled={currentPage === totalPages}
                    >
                      <PiCaretLineRightBold />
                    </button>
                  </div>
                </div>
              </div>

              {/* ======== Modal ======== */}
              <div
                className="modal fade"
                id="ContactViewModal"
                tabIndex="-1"
                aria-labelledby="ContactViewModalLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5
                        className="modal-title fw-normal"
                        id="ContactViewModalLabel"
                        style={{ fontFamily: "Chayalipi" }}
                      >
                        যোগাযোগ ভিউ
                      </h5>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>

                    <div
                      className="modal-body d-flex flex-column justify-content-center align-items-center text-center"
                      style={{
                        padding: "2rem",
                        borderRadius: "8px",
                        maxWidth: "600px",
                        margin: "0 auto",
                        fontFamily: "Arial, sans-serif",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "3rem",
                          marginBottom: "1rem",
                        }}
                      >
                        📬
                      </div>

                      <div
                        className="text-start w-100"
                        style={{
                          maxWidth: "500px",
                          fontSize: "1rem",
                        }}
                      >
                        <p>
                          <strong>Name:</strong> {item && item.name}
                        </p>
                        <p>
                          <strong>Email:</strong> {item && item.email}
                        </p>
                        <p>
                          <strong>Subject:</strong> {item && item.subject}
                        </p>
                        <p>
                          <strong>Phone:</strong> {item && item.phone}
                        </p>
                        <p>
                          <strong>Message:</strong> {item && item.message}
                        </p>
                      </div>

                      <p
                        className="text-muted small mt-3"
                        style={{ fontSize: "0.85rem" }}
                      >
                        Please check your inbox or admin panel for the full
                        message details.
                      </p>
                    </div>

                    <div className="modal-footer">
                      <button
                        type="button"
                        className="btn btn-danger"
                        data-bs-dismiss="modal"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* ======== Delete Modal ======== */}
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
                        onClick={() => deleteContact(receivedId)}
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
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
