import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [productToEdit, setProductToEdit] = useState(null);

  useEffect(() => {
    const savedProducts = localStorage.getItem("produtos-loja-galo");

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("produtos-loja-galo", JSON.stringify(products));
  }, [products]);

  function handleSaveProduct(product) {
    if (productToEdit) {
      const updatedProducts = products.map((item) =>
        item.id === productToEdit.id ? { ...product, id: productToEdit.id } : item
      );

      setProducts(updatedProducts);
      setProductToEdit(null);
    } else {
      const newProduct = {
        ...product,
        id: Date.now(),
      };

      setProducts([...products, newProduct]);
    }
  }

  function handleEditProduct(product) {
    setProductToEdit(product);
  }

  function handleDeleteProduct(id) {
    const confirmDelete = window.confirm("Deseja realmente excluir este produto?");

    if (confirmDelete) {
      const filteredProducts = products.filter((product) => product.id !== id);
      setProducts(filteredProducts);
    }
  }

  function handleCancelEdit() {
    setProductToEdit(null);
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Cadastro de Produtos - Loja Galo 13</h1>
        <p>CRUD de produtos para e-commerce desenvolvido em React.JS</p>
      </header>

      <ProductForm
        onSaveProduct={handleSaveProduct}
        productToEdit={productToEdit}
        onCancelEdit={handleCancelEdit}
      />

      <ProductList
        products={products}
        onEditProduct={handleEditProduct}
        onDeleteProduct={handleDeleteProduct}
      />
    </div>
  );
}

export default App;