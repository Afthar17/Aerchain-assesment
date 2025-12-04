import { create } from "zustand";
import axios from "../lib/axios.js";
import { toast } from "react-hot-toast";

export const useTodoStore = create((set) => ({
  todos: [],
  loading: false,

  getTodos: async () => {
    try {
      set({ loading: true });
      const response = await axios.get("/todos/get-todos");
      set({ todos: response.data.todos || [], loading: false });
    } catch (error) {
      set({ loading: false });
      return toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  },

  createTodo: async (data) => {
    try {
      set({ loading: true });
      const response = await axios.post("/todos/create-todo", data);
      set((state) => ({
        loading: false,
        todos: [...state.todos, response.data.todo], // append new todo
      }));
    } catch (error) {
      set({ loading: false });
      return toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  },

  updateTodo: async (id, data) => {
    try {
      set({ loading: true });
      const response = await axios.put(`/todos/update-todo/${id}`, data);
      set((state) => ({
        loading: false,
        todos: state.todos.map((t) => (t._id === id ? response.data.todo : t)),
      }));
    } catch (error) {
      set({ loading: false });
      return toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  },

  deleteTodo: async (id) => {
    try {
      set({ loading: true });
      await axios.delete(`/todos/delete-todo/${id}`);
      set((state) => ({
        loading: false,
        todos: state.todos.filter((t) => t._id !== id),
      }));
    } catch (error) {
      set({ loading: false });
      return toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  },

  searchTodos: async (query) => {
    try {
      set({ loading: true });
      const response = await axios.get(`/todos/search-todos?query=${query}`);
      set({ todos: response.data.todos || [], loading: false });
    } catch (error) {
      set({ loading: false });
      return toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  },

  filterTodos: async (priority, status) => {
    try {
      set({ loading: true });
      const response = await axios.get(
        `/todos/filter-todos?priority=${priority}&status=${status}`
      );
      set({ todos: response.data.todos || [], loading: false });
    } catch (error) {
      set({ loading: false });
      return toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  },
}));
