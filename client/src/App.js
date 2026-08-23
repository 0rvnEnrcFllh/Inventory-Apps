import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);
  const URL = "http://localhost:3000";

  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);

  const getItems = () => {
    axios({
      method: "GET",
      url: `${URL}/items`,
    })
      .then((res) => {
        setItems(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getItems();
  }, []);

  const submitHandler = (e) => {
    e.preventDefault();

    axios({
      method: "POST",
      url: `${URL}/items`,
      data: {
        name,
        type,
        price: +price,
        stock: +stock,
      },
    })
      .then((result) => {
        console.log(result);
        getItems();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const deleteHandler = (e, id) => {
    e.preventDefault();

    axios({
      method: "DELETE",
      url: `${URL}/items/${id}`,
    })
      .then((result) => {
        console.log(result);
        getItems();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="container">
      <div className="row text-center">
        <div className="col-12 bg-primary text-white">
          <h1>Inventory Applications</h1>
        </div>
      </div>
      <div className="row">
        <div className="col-4">
          <div className="row">
            <div className="col-12">
              <h3>Input item</h3>
              <hr />
            </div>
            <div className="col-12">
              <form>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    className="form-control"
                    onChange={(e) => setName(e.target.value)}
                  />
                  <div className="form-text">Input item's name</div>
                </div>
                <div className="mb-3">
                  <label className="form-label">Type</label>
                  <input
                    className="form-control"
                    onChange={(e) => setType(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Price</label>
                  <input
                    className="form-control"
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Stock</label>
                  <input
                    className="form-control"
                    onChange={(e) => setStock(e.target.value)}
                  />
                </div>
                <button
                  onClick={(e) => submitHandler(e)}
                  type="submit"
                  className="btn btn-primary"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
        <div className="col-8">
          <div className="row">
            <div className="col-12">
              <h3>List items</h3>
              <hr />
            </div>
            <div className="col-12">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th scope="col">id</th>
                    <th scope="col">Name</th>
                    <th scope="col">Price</th>
                    <th scope="col">Stock</th>
                    <th className="text-center" colSpan={2}>
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="table-group-divider">
                  {items.length !== 0 ? (
                    items.map((item) => {
                      return (
                        <tr key={item.id}>
                          <td>{item.id}</td>
                          <td>
                            {item.name} - <i>{item.type}</i>
                          </td>
                          <td>Rp. {item.price}</td>
                          <td>{item.stock} pcs</td>
                          <td className="text-center align-middle">
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={(e) => deleteHandler(e, item.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">
                        There is no items
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
