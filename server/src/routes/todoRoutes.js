import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  createTodo,
  deleteTodo,
  filterTodos,
  getTodo,
  getTodos,
  searchTodos,
  updateTodo,
} from "../controllers/todoController.js";

const router = express.Router();

router.get("/get-todos", protect, getTodos);
router.get("/get-todos/:id", protect, getTodo);
router.get("/search-todos", protect, searchTodos);
router.get("/filter-todos", protect, filterTodos);
router.post("/create-todo", protect, createTodo);
router.put("/update-todo/:id", protect, updateTodo);
router.delete("/delete-todo/:id", protect, deleteTodo);

export default router;
