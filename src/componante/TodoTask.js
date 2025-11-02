import { Stack } from "@mui/material"
import TaskContainer from "./TaskContainer"

export default function TodoTask({ taskList }){
  return (
    <>
      <Stack spacing={3}>
        {taskList
          .filter((t) => t.state === false)
          .map((t, i) => (
            <TaskContainer
              key={i}
              id={i}
              Title={t.Title}
              detailes={t.details}
              state={t.state}
            />
          ))}
      </Stack>
    </>
  );
}