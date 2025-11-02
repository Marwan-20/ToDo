import { Button, Container, DialogActions, DialogContent, Stack, TextField } from '@mui/material';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import EditIcon from '@mui/icons-material/Edit';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import { useState } from 'react';


export default function TaskContainer({ taskList = [], filter = "all", onUpdate, onDelet, changeState }) {
  const [open, setOpen] = useState(false);
  const [updateedTask, setupdateedTask] = useState("");
  const [updateDetailes, setupdateDetailes] = useState("");
  const [currentId, setCurrentId] = useState(null);

  const filteredTasks =
    filter === "done"
      ? taskList.filter((t) => t.state === true)
      : filter === "todo"
      ? taskList.filter((t) => t.state === false)
      : taskList;

  function handleopen(id) {
    setCurrentId(id);
    setOpen(true);
  }
  function handleClose() {
    setOpen(false);
  }

  return (
    <>
      {filteredTasks.map((t, i) => (
        <Container
          key={i}
          sx={{
            border: '5px solid black',
            backgroundColor: 'black',
            borderColor: t.state ? "lightgreen" : "black",
            borderRadius: "10px",
            transition: '0.3s',
            marginBottom: '10px',
          }}
        >
          <Stack direction={'row-reverse'} sx={{ alignItems: "center", justifyContent: "space-between", padding: "20px" }}>
            <Stack spacing={1}>
              <h3>{t.Title}</h3>
              <span>{t.details}</span>
              <span style={{fontSize: "10px", color: "#eee", textAlign: "right"}}>{t.date}</span>
            </Stack>

            <Stack direction='row' spacing={2} sx={{ justifyContent: "space-evenly", alignContent: "center" }}>
              <CheckCircleOutlineRoundedIcon onClick={() => changeState(i)} />
              <DeleteOutlineRoundedIcon onClick={() => onDelet(i)} />
              <EditIcon onClick={() => handleopen(i)} />
            </Stack>
          </Stack>
        </Container>
      ))}

      <Dialog  open={open} onClose={handleClose}>
        <DialogTitle sx={{color: "black", width: "250px", textAlign: "right"}}>تعديل المهمة</DialogTitle>
        <DialogContent>
          <Stack direction={'column'} spacing={3}>
            <TextField
              variant='standard'
              autoComplete='off'
              placeholder='Task title'
              value={updateedTask}
              onChange={(e) => setupdateedTask(e.target.value)}
            />
            <TextField
              variant='standard'
              autoComplete='off'
              placeholder='Task detailes'
              value={updateDetailes}
              onChange={(e) => setupdateDetailes(e.target.value)}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            variant='text'
            onClick={() => {
              onUpdate(currentId, updateedTask, updateDetailes);
              handleClose();
            }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
