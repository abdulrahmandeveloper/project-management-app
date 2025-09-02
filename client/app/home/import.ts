import Header from "@/(components)/Header";
import { chartColors, COLORS, column } from "@/(constants)/home";
import {
  Priority,
  Project,
  Task,
  useGetProjectsQuery,
  useGetTasksQuery,
} from "@/state/api";
import { DataGrid } from "@mui/x-data-grid";
import { dataGridClassNames } from "lib/utils";
import React from "react";
import {
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Legend,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import {
  handleChange,
  priorityCount,
  projectStatus,
  statusCount,
  taskDistribution,
} from "./constants";
import AddNewTask from "@/(components)/AddNewTask";
import { useState } from "react";
import Paper from "@mui/material";
import { demo_tasks, todoTasks } from "./constants";

export {
  Header,
  chartColors,
  COLORS,
  column,
  Priority,
  Project,
  Task,
  useGetProjectsQuery,
  useGetTasksQuery,
  DataGrid,
  dataGridClassNames,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Legend,
  Bar,
  PieChart,
  Pie,
  Cell,
  React,
  LineChart,
  Line,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  handleChange,
  priorityCount,
  projectStatus,
  statusCount,
  taskDistribution,
  AddNewTask,
  useState,
  Paper,
  demo_tasks,
  todoTasks,
};
