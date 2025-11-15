import React, { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

const empty = {
  title: "",
  brand: "",
  color: "",
  rating: "",
  reviews: "",
  originalPrice: "",
  discountedPrice: "",
  discountPercent: "",
  image: ""
};

function UserForm() {
  const { dispatch } = useContext(UserContext);
  const [form, setForm] = useState(empty);

  const onChange = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const submit = e => {
    e.preventDefault();
    const payload = {
      ...form,
      id: Date.now(),
      rating: Number(form.rating || 0),
      reviews: Number(form.reviews || 0),
      originalPrice: Number(form.originalPrice || 0),
      discountedPrice: Number(form.discountedPrice || 0),
      discountPercent:
        form.discountPercent || Math.round(((form.originalPrice - form.discountedPrice) / form.originalPrice) * 100)
    };
    dispatch({ type: "ADD", payload });
    setForm(empty);
  };

  return (
    <form className=" content row g-2 mb-4" onSubmit={submit}>
      <div className="col-md-4">
        <input className="form-control" placeholder="Title" value={form.title}
               onChange={e => onChange("title", e.target.value)} required />
      </div>
      <div className="col-md-2">
        <input className="form-control" placeholder="Brand" value={form.brand}
               onChange={e => onChange("brand", e.target.value)} />
      </div>
      <div className="col-md-2">
        <input className="form-control" placeholder="Color" value={form.color}
               onChange={e => onChange("color", e.target.value)} />
      </div>
      
      <div className="col-md-2">
        <input type="url" className="form-control" placeholder="Image URL" value={form.image}
               onChange={e => onChange("image", e.target.value)} required />
      </div>

      <div className="col-md-2">
        <input type="number" step="0.1" className="form-control" placeholder="Rating" value={form.rating}
               onChange={e => onChange("rating", e.target.value)} />
      </div>
      <div className="col-md-2">
        <input type="number" className="form-control" placeholder="Reviews" value={form.reviews}
               onChange={e => onChange("reviews", e.target.value)} />
      </div>
      <div className="col-md-2">
        <input type="number" className="form-control" placeholder="Original Price" value={form.originalPrice}
               onChange={e => onChange("originalPrice", e.target.value)} required />
      </div>
      <div className="col-md-2">
        <input type="number" className="form-control" placeholder="Discounted Price" value={form.discountedPrice}
               onChange={e => onChange("discountedPrice", e.target.value)} required />
      </div>
      <div className="col-md-2">
        <input type="number" className="form-control" placeholder="Discount %" value={form.discountPercent}
               onChange={e => onChange("discountPercent", e.target.value)} />
      </div>
      

      <div className="col-md-2">
        <button className="btn btn-success w-100">Add</button>
      </div>
    </form>
  );
}

export default UserForm;