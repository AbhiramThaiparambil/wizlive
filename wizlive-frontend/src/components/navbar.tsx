import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';



const Navbar=()=>{


  return (
    <>
<AppBar className="bg-gray-950 h-14 text-white md:px-5 ">
<Tooltip className='my-auto' title="wizlive"><h1>wizlive</h1></Tooltip>
</AppBar>

    
    </>
  );
}
export default Navbar;
