import { Container } from "@mui/material";
import Box from "@mui/material/Box";
import CameraView from "./CameraView";

const videoChat = () => {
  return (
    <Container className="mt-15 flex bg-red-600">
      <Box className="h-96 m-5 w-1/2  ">
        <CameraView />
      </Box>
      <Box className="h-96  m-5 w-1/2 bg-yellow-200"></Box>
    </Container>
  );
};

export default videoChat;
