const ItemRoute = require("express").Router();
const ItemController = require("../controllers/ItemControllers");

ItemRoute.get("/", ItemController.getItems);
ItemRoute.post("/", ItemController.addItems);
ItemRoute.delete("/:id", ItemController.deleteItems);
ItemRoute.put("/:id", ItemController.updateItems);

module.exports = ItemRoute;
