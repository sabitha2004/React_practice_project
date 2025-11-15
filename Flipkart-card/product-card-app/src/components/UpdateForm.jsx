import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";

export default function UpdateForm() {
  const { state, dispatch } = useContext(UserContext);
  const editing = state.editing;
  const [form, setForm] = useState(editing?.item ?? {});

  useEffect(() => {
    setForm(editing?.item ?? {});
  }, [editing]);

  if (!editing) return null;

  const onChange = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const isValidUrl = (url) => /^https?:\/\/.+\.(jpg|jpeg|png|webp)$/i.test(url);

  const save = (e) => {
    e.preventDefault();

    if (!isValidUrl(form.image)) {
      alert("Please enter a valid image URL (jpg, jpeg, png, webp)");
      return;
    }

    const item = {
      ...form,
      rating: Number(form.rating || 0),
      reviews: Number(form.reviews || 0),
      originalPrice: Number(form.originalPrice || 0),
      discountedPrice: Number(form.discountedPrice || 0),
      discountPercent:
        form.discountPercent ||
        Math.round(
          ((form.originalPrice - form.discountedPrice) / form.originalPrice) *
            100
        ) ||
        0,
    };

    dispatch({ type: "UPDATE", payload: { index: editing.index, item } });
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ background: "rgba(0,0,0,.35)" }}
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <form onSubmit={save}>
            <div className="modal-header">
              <h5 className="modal-title">Edit Product</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => dispatch({ type: "CANCEL_EDIT" })}
              ></button>
            </div>

            <div className="modal-body">
              <div className="row g-2">
                <div className="col-md-6">
                  <input
                    className="form-control"
                    placeholder="Title"
                    value={form.title || ""}
                    onChange={(e) => onChange("title", e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-3">
                  <input
                    className="form-control"
                    placeholder="Brand"
                    value={form.brand || ""}
                    onChange={(e) => onChange("brand", e.target.value)}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    className="form-control"
                    placeholder="Color"
                    value={form.color || ""}
                    onChange={(e) => onChange("color", e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    placeholder="Rating"
                    value={form.rating || ""}
                    onChange={(e) => onChange("rating", e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Reviews"
                    value={form.reviews || ""}
                    onChange={(e) => onChange("reviews", e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Original Price"
                    value={form.originalPrice || ""}
                    onChange={(e) => onChange("originalPrice", e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Discounted Price"
                    value={form.discountedPrice || ""}
                    onChange={(e) =>
                      onChange("discountedPrice", e.target.value)
                    }
                  />
                </div>

                <div className="col-md-4">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Discount %"
                    value={form.discountPercent || ""}
                    onChange={(e) =>
                      onChange("discountPercent", e.target.value)
                    }
                  />
                </div>


                <div className="col-md-4">
                  <input
                    className="form-control"
                    placeholder="Image URL"
                    value={form.image || ""}
                    onChange={(e) => onChange("image", e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-primary">Save</button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => dispatch({ type: "CANCEL_EDIT" })}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
