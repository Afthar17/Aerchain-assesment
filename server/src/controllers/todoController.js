import User from "../models/authModel.js";
import Todo from "../models/todoModel.js";

export const getTodos = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res
        .status(401)
        .json({ message: "Not authorized, user not found" });
    }
    const todos = await Todo.find({ user: user._id });
    res.status(200).json({ todos: todos });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
    console.log(error.message, error.stack);
  }
};

export const getTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById(id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json({ todo: todo });
  } catch (error) {
    req
      .status(500)
      .json({ message: "Internal server error", error: error.message });
    console.log(error.message, error.stack);
  }
};

export const createTodo = async (req, res) => {
  try {
    const { title, description, priority, status, dueDate } = req.body;
    const user = req.user;
    if (!user) {
      return res
        .status(401)
        .json({ message: "Not authorized, user not found" });
    }
    if (!title || !description || !priority || !status || !dueDate) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const todo = await Todo.create({
      title,
      description,
      priority,
      status,
      dueDate,
      user: user._id,
    });
    if (!todo) {
      return res.status(404).json({ message: "Error creating todo" });
    }
    res.status(201).json({ todo: todo });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
    console.log(error.message, error.stack);
  }
};

export const updateTodo = async (req, res) => {
  try {
    const updateFields = [
      "title",
      "description",
      "priority",
      "status",
      "dueDate",
    ];
    const { id } = req.params;
    const update = {};
    for (const field of updateFields) {
      if (req.body[field]) {
        update[field] = req.body[field];
      }
    }
    const todo = await Todo.findByIdAndUpdate(id, update, { new: true });
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json({ todo: todo });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
    console.log(error.message, error.stack);
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
    console.log(error.message, error.stack);
  }
};

export const searchTodos = async (req, res) => {
  try {
    const { query } = req.query;
    const todos = await Todo.find({ $text: { $search: query } });
    if (!todos) {
      return res.status(404).json({ message: "No todos found" });
    }
    res.status(200).json({ todos: todos });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
    console.log(error.message, error.stack);
  }
};

export const filterTodos = async (req, res) => {
  try {
    const { priority, status } = req.query;
    const filter = {};
    if (priority) {
      filter.priority = priority;
    }
    if (status) {
      filter.status = status;
    }
    const todos = await Todo.find(filter);
    if (!todos) {
      return res.status(404).json({ message: "No todos found" });
    }
    res.status(200).json({ todos: todos });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
    console.log(error.message, error.stack);
  }
};
