import { Tooltip } from "@mui/material";
import AppBar from "@mui/material/AppBar";

const Navbar = () => {
  return (
    <>
      <AppBar className="bg-gray-950 h-14 text-white md:px-5 ">
        <Tooltip className="my-auto" title="wizlive">
          <h1>wizlive</h1>
        </Tooltip>
      </AppBar>
    </>
  );
};
export default Navbar;
