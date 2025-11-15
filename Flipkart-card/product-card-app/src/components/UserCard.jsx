import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { RxCross2 } from "react-icons/rx";
import { HiMiniPencilSquare } from "react-icons/hi2";

const rupee = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

function UserCard({ item, index }) {
  const { dispatch } = useContext(UserContext);

  const bgPill = (
    <span className="badge bg-success">
      {item.rating}
      <span className="ms-1">★</span>
    </span>
  );

  return (
    <div className="card h-100 shadow-sm border-2 black">
      <div
        className="p-3 d-flex align-items-center justify-content-center"
        style={{ height: 180 }}
      >
        <img
          src={item.image}
          alt={item.title}
          className="h-100"
          style={{ objectFit: "contain", maxWidth: "100%" }}
        />
      </div>

      <div className="card-body pt-0">
        <p className="text-muted small mb-1">
          {item.color} • {item.quality}
        </p>
        <h6
          className="card-title mb-1"
          title={item.title}
          style={{ minHeight: 40 }}
        >
          {item.title}
        </h6>

        <div className="d-flex align-items-center gap-2 mb-1">
          {bgPill}
          <span className="text-secondary small">
            ({Number(item.reviews).toLocaleString("en-IN")})
          </span>
          {item.assured && (
            <span className="badge bg-primary-subtle text-primary border">
              Assured
            </span>
          )}
        </div>

        <div className="d-flex align-items-baseline gap-2">
          <span className="fw-bold fs-5">{rupee(item.discountedPrice)}</span>
          <span className="text-decoration-line-through text-muted">
            {rupee(item.originalPrice)}
          </span>
          <span className="text-success fw-semibold">
            {item.discountPercent}% off
          </span>
        </div>

        <div className="text-success small mt-1">{item.bankOffer}</div>
      </div>

      <div className="card-footer bg-white border-0 d-flex gap-2">
        <button
          className="btn btn-outline-primary btn-sm"
          onClick={() =>
            dispatch({ type: "START_EDIT", payload: { index, item } })
          }
        >
          <HiMiniPencilSquare />
        </button>
        <button
          className="btn btn-outline-danger btn-sm position-absolute top-0 end-0 m-2"
          onClick={() => dispatch({ type: "DELETE", payload: { index } })}
        >
          <RxCross2 />
        </button>

        {/* 🛒 Add to Cart button */}
        <button
          className="btn btn-success btn-sm ms-auto"
          onClick={() =>
            dispatch({ type: "ADD_TO_CART", payload: { item } })
          }
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default UserCard;
