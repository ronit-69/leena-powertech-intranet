import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Menu, MenuItem } from '@mui/material';

const departments = ['HR', 'IT', 'PROCUREMENT', 'BUSINESS DEVELOPMENT', 'ACCOUNTS'];

const Navbar = ({ onLogout }) => {
  const [depAnchorEl, setDepAnchorEl] = useState(null);
  const navigate = useNavigate();

  const handleDepClick = (event) => setDepAnchorEl(event.currentTarget);
  const handleDepClose = () => setDepAnchorEl(null);

  const handleDepSelect = (dep) => {
    handleDepClose();
    navigate('/departments', { state: { department: dep } });
  };

  return (
    <AppBar position="static" color="primary" elevation={6}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          Leena PowerTech Intranet
        </Typography>
        <div>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/knowledge-centre">Knowledge Centre</Button>
          <Button color="inherit" component={Link} to="/achievements">Achievements</Button>
          <Button color="inherit" onClick={handleDepClick}>Departments</Button>
          <Menu anchorEl={depAnchorEl} open={Boolean(depAnchorEl)} onClose={handleDepClose}>
            {departments.map((dep) => (
              <MenuItem key={dep} onClick={() => handleDepSelect(dep)}>
                {dep}
              </MenuItem>
            ))}
          </Menu>
          <Button color="inherit" onClick={onLogout}>Logout</Button>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
