import { Button, Container } from "@mui/material";

const LandingPage = () => {
  return (
    <Container className="mt-10 flex flex-col pt-[20%]">
      <h1 className="text-center font-sans text-8xl">
        wizlive - real time video chat app{" "}
      </h1>
      <Button className="justify-center" variant="contained" disableElevation>
        start chat
      </Button>
    </Container>
  );
};

export default LandingPage;
