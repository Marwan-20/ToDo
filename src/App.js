import "./App.css";
import { Box, Button, Stack, TextField } from "@mui/material";
import TaskContainer from "./componante/TaskContainer";
import AlertComponante from "./componante/AlertComponante";
import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";

function App() {
  const [taskStorge, setTaskStorge] = useState(() => {
    const saved = window.localStorage.getItem("task");
    return saved ? JSON.parse(saved) : [];
  });

  const [task, setTask] = useState("");
  const [alert, setAlert] = useState();

  useEffect(() => {
    window.localStorage.setItem("task", JSON.stringify(taskStorge));
  }, [taskStorge]);

  function insertTask() {
    if (task.trim() === "") {
      setAlert(<AlertComponante type="error" content="Task cannot be empty" />);
      setTimeout(() => setAlert(null), 5000);
      return;
    }

    let date = new Date()
    let current = date.toLocaleTimeString()
    

    const updatedTasks = [
      ...taskStorge,
      { Title: task, details: "", state: false, date: current},
    ];
    setTaskStorge(updatedTasks);
    setTask("");
    setAlert(null);
  }

  function updateTask(taskId, newTitle, newDetailes) {
    let updated = [...taskStorge];
    updated[taskId].Title = newTitle;
    updated[taskId].details = newDetailes;
    setTaskStorge(updated);
    setAlert(<AlertComponante type="success" content="Task updated" />);
    setTimeout(() => setAlert(null), 5000);
  }

  function deleteTask(taskId) {
    let deletedList = taskStorge.filter((_, i) => i !== taskId);
    setTaskStorge(deletedList);
    setAlert(<AlertComponante type="success" content="Task deletd" />);
    setTimeout(() => setAlert(null), 5000);
  }

  function changeState(id) {
    let updated = [...taskStorge];
    updated[id].state = true;
    setTaskStorge(updated);
  }

  return (
    <div className="App" direction="rtl">
      <Box sx={{ maxWidth: "350px", margin: "auto" }}>
        <h1>مهامي</h1>

        <ul>
          <Stack direction="row" spacing={4}>
            <Link to="/todotask">
              <li>
                <Button variant="contained" sx={{ fontWeight: "bold" }}>
                  غير منجز
                </Button>
              </li>
            </Link>

            <Link to="/donetask">
              <li>
                <Button variant="contained" sx={{ fontWeight: "bold" }}>
                  المنجز
                </Button>
              </li>
            </Link>

            <Link to="/">
              <li>
                <Button variant="contained" sx={{ fontWeight: "bold" }}>
                  الكل
                </Button>
              </li>
            </Link>
          </Stack>
        </ul>

        <Stack spacing={3}>
          <Routes>
            <Route
              path="/"
              element={
                <TaskContainer
                  taskList={taskStorge}
                  filter="all"
                  onUpdate={updateTask}
                  onDelet={deleteTask}
                  changeState={changeState}
                />
              }
            />
            <Route
              path="/donetask"
              element={
                <TaskContainer
                  taskList={taskStorge}
                  filter="done"
                  onUpdate={updateTask}
                  onDelet={deleteTask}
                  changeState={changeState}
                />
              }
            />
            <Route
              path="/todotask"
              element={
                <TaskContainer
                  taskList={taskStorge}
                  filter="todo"
                  onUpdate={updateTask}
                  onDelet={deleteTask}
                  changeState={changeState}
                />
              }
            />
          </Routes>
        </Stack>

        <Stack spacing={2} sx={{ margin: "auto" }}>
          <TextField
            onKeyDown={(e) => {
              if (e.key === "Enter") insertTask();
            }}
            autoComplete="off"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            variant="standard"
            placeholder="اضافة مهمه"
            sx={{
              input: { color: "white" },
              "& .MuiInputBase-input::placeholder": {
                color: "white",
                opacity: .8, 
                textAlign: "right"
              },
            }}
          />
          <Button
            sx={{ color: "white", borderRadius: "10px" }}
            onClick={insertTask}
            variant="outlined"
          >
            اضافة
          </Button>
        </Stack>
        {alert}
      </Box>
    </div>
  );
}

export default App;
