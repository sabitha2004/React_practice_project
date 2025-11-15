import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import productsData from "../data/Product.json";

export default function ProductList() {
  const { dispatch } = useContext(CartContext);
  const [products, setProducts] = useState(productsData);
  const [editId, setEditId] = useState(null);
  const [editedProduct, setEditedProduct] = useState({});

  const handleEdit = (product) => {
    setEditId(product.id);
    setEditedProduct(product);
  };

  const handleSave = () => {
    setProducts(
      products.map((p) =>
        p.id === editId ? { ...p, ...editedProduct } : p
      )
    );
    setEditId(null);
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="row">
      {products.map((p) => (
        <div className="col-md-4" key={p.id}>
          <div className="card p-3 mb-3">
            {editId === p.id ? (
              <div>
                <input
                  type="text"
                  className="form-control mb-2"
                  value={editedProduct.name}
                  onChange={(e) =>
                    setEditedProduct({ ...editedProduct, name: e.target.value })
                  }
                />
                <input
                  type="number"
                  className="form-control mb-2"
                  value={editedProduct.price}
                  onChange={(e) =>
                    setEditedProduct({ ...editedProduct, price: Number(e.target.value) })
                  }
                />
                <input
                  type="text"
                  className="form-control mb-2"
                  value={editedProduct.brand}
                  onChange={(e) =>
                    setEditedProduct({ ...editedProduct, brand: e.target.value })
                  }
                />
                <button
                  className="btn btn-success me-2"
                  onClick={handleSave}
                >
                  Save
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setEditId(null)}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div>
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.name}
                    className="card-img-top mb-2"
                  />
                )}
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">Brand: {p.brand}</p>
                <p className="card-text">Color: {p.color}</p>
                <p className="card-text">Price: ₹{p.price}</p>
                <p className="card-text">Rating: {p.rating}</p>


                <button
                  className="btn btn-primary me-2"
                  onClick={() => dispatch({ type: "ADD_TO_CART", payload: p })}
                >
                  Add to Cart
                </button>
                <button
                  className="btn btn-warning me-2"
                  onClick={() => handleEdit(p)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
