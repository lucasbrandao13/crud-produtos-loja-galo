function ProductList({ products, onEditProduct, onDeleteProduct }) {
  return (
    <section className="card">
      <h2>Produtos Cadastrados</h2>

      {products.length === 0 ? (
        <p className="empty-message">Nenhum produto cadastrado ainda.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Preço</th>
                <th>Estoque</th>
                <th>Descrição</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>
                    {product.price.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </td>
                  <td>{product.stock}</td>
                  <td>{product.description || "Sem descrição"}</td>
                  <td className="actions">
                    <button
                      className="btn-edit"
                      onClick={() => onEditProduct(product)}
                    >
                      Editar
                    </button>

                    <button
                      className="btn-delete"
                      onClick={() => onDeleteProduct(product.id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ProductList;