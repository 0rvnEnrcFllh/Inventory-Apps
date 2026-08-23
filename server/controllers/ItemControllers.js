const { where } = require("sequelize");
const { item } = require("../models");

class ItemControllers {
  static getItems(req, res) {
    item
      .findAll()
      .then((items) => {
        res.json(items);
      })
      .catch((err) => {
        res.json(err);
      });
  }
  static addItems(req, res) {
    const { name, type, price, stock } = req.body;

    item
      .create({
        name,
        type,
        price,
        stock,
      })
      .then((result) => {
        res.json(result);
      })
      .catch((err) => {
        res.json(err);
      });
  }
  static deleteItems(req, res) {
    const id = +req.params.id;

    item
      .destroy({
        where: {
          id,
        },
      })
      .then((result) => {
        res.json(result);
      })
      .catch((err) => {
        res.json(err);
      });
  }
  static updateItems(req, res) {
    const id = +req.params.id;
    const { name, type, price, stock } = req.body;

    item
      .update(
        {
          name,
          type,
          price,
          stock,
        },
        {
          where: {
            id,
          },
        },
      )
      .then((result) => {
        res.json(result);
      })
      .catch((err) => {
        res.json(err);
      });
  }
}

module.exports = ItemControllers;
