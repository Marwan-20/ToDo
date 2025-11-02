import { Alert } from "@mui/material"
export default function AlertComponante({type, content}) {
  console.log(type)
  return(
    <>
    <Alert sx={{backgroundColor: "transparent", color: "white", marginTop: "25px"}} severity={type} variant="standard">{content}</Alert>
    </>
  )
}