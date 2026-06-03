import { useEffect, useState } from "react";

function ProductForm({ onSaveProduct, productToEdit, onCancelEdit }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name);
      setCategory(productToEdit.category);
      setPrice(productToEdit.price);
      setStock(productToEdit.stock);
      setDescription(productToEdit.description);
    }
  }, [productToEdit]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!name || !category || !price || !stock) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    const product = {
      name,
      category,
      price: Number(price),
      stock: Number(stock),
      description,
    };

    onSaveProduct(product);
    clearForm();
  }

  function clearForm() {
    setName("");
    setCategory("");
    setPrice("");
    setStock("");
    setDescription("");
  }

  function handleCancel() {
    clearForm();
    onCancelEdit();
  }

  return (
    <section className="card">
      <h2>{productToEdit ? "Editar Produto" : "Cadastrar Novo Produto"}</h2>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Nome do produto *</label>
          <input
            type="text"
            placeholder="Ex: Camisa Galo Oficial"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Categoria *</label>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">Selecione uma categoria</option>
            <option value="Camisas">Camisas</option>
            <option value="Shorts">Shorts</option>
            <option value="Acessórios">Acessórios</option>
            <option value="Produtos Oficiais">Produtos Oficiais</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Preço *</label>
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="Ex: 149.90"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Estoque *</label>
            <input
              type="number"
              min="0"
              placeholder="Ex: 20"
              value={stock}
              onChange={(event) => setStock(event.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Descrição</label>
          <textarea
            placeholder="Ex: Camisa do Atlético Mineiro modelo torcedor."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          ></textarea>
        </div>

        <div className="buttons">
          <button type="submit" className="btn-save">
            {productToEdit ? "Salvar Alterações" : "Cadastrar Produto"}
          </button>

          {productToEdit && (
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ProductForm;