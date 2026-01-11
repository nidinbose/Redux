import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getById, updateProduct } from "../../Features/productSlice";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { singleProduct, loading, error } = useSelector(
    (state) => state.product
  );

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    image: "" // base64
  });

  /* ================= FETCH PRODUCT ================= */
  useEffect(() => {
    if (id) dispatch(getById(id));
  }, [dispatch, id]);

  /* ================= SET FORM DATA ================= */
  useEffect(() => {
    if (singleProduct) {
      setForm({
        title: singleProduct.title || "",
        description: singleProduct.description || "",
        price: singleProduct.price || "",
        image: singleProduct.image || ""
      });
    }
  }, [singleProduct]);

  /* ================= HANDLE INPUT ================= */
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  /* ================= BASE64 IMAGE ================= */
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result // base64 string
      }));
    };
    reader.readAsDataURL(file);
  };

  /* ================= UPDATE PRODUCT ================= */
  const submitUpdate = async (e) => {
    e.preventDefault();

    try {
      await dispatch(
        updateProduct({
          id,
          data: {
            title: form.title,
            description: form.description,
            price: form.price,
            image: form.image
          }
        })
      ).unwrap();

      alert("Product updated successfully");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <form onSubmit={submitUpdate}>
      <input
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
      />

      <input
        type="text"
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        required
      />

      <input
        type="number"
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="Price"
        required
      />

      {form.image && (
        <img src={form.image} alt="preview" width="120" />
      )}

      <input type="file" accept="image/*" onChange={handleFileChange} />

      <button type="submit">
        Update Product
      </button>
    </form>
  );
};

export default EditProduct;
