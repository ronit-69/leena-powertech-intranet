import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import DepartmentCard from '../components/DepartmentCard';
import { fetchEmployeeData, fetchDepartmentData } from '../utils/fetchSheetData';
import { Grid, Typography, MenuItem, Select } from '@mui/material';

const departments = ['HR', 'IT', 'PROCUREMENT', 'BUSINESS DEVELOPMENT', 'ACCOUNTS'];

const Departments = ({ loggedInUserEmail }) => {
  const location = useLocation();
  const [selectedDept, setSelectedDept] = useState(location.state?.department || 'HR');
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  // Replace with your actual published CSV URLs for employee and data links tabs
const empDataCSVUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQEKz8cE5j2e3mIxeChxoy1p7r79rU7g-b4UeGIXULaXcGlVLP_aETLWfPPPkNB8EStW5JrTo0m0vz3/pub?gid=790335926&single=true&output=csv';
  const dataLinksCSVUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQEKz8cE5j2e3mIxeChxoy1p7r79rU7g-b4UeGIXULaXcGlVLP_aETLWfPPPkNB8EStW5JrTo0m0vz3/pub?gid=150659096&single=true&output=csv';


  useEffect(() => {
    async function loadData() {
      setLoading(true);

      console.log('Logged in Email:', loggedInUserEmail);

      if (!loggedInUserEmail || typeof loggedInUserEmail !== 'string') {
        console.warn('No valid logged in email found.');
        setCards([]);
        setLoading(false);
        return;
      }

      try {
        // Fetch employee info lookup
        const employeeLookup = await fetchEmployeeData(empDataCSVUrl);
        console.log('Employee Lookup:', employeeLookup);

        const userInfo = employeeLookup[loggedInUserEmail.toLowerCase()];
        console.log('User Info for logged in email:', userInfo);

        if (!userInfo) {
          console.warn(`No employee info found for email: ${loggedInUserEmail}`);
          setCards([]);
          setLoading(false);
          return;
        }

        if (userInfo.department !== selectedDept) {
          console.warn(`User department (${userInfo.department}) does not match selected department (${selectedDept}).`);
          setCards([]);
          setLoading(false);
          return;
        }

        // Fetch all cards for the selected department
        const allCards = await fetchDepartmentData(dataLinksCSVUrl, selectedDept);
        console.log('All Cards fetched:', allCards);

        // Filter cards by WHO CAN ACCESS logic
        const filteredCards = allCards.filter(card => {
          const access = (card.access || '').toLowerCase().trim();
          if (access === 'all') return true;
          const allowedDesignations = access.split(',').map(d => d.trim().toLowerCase());
          const hasAccess = allowedDesignations.includes(userInfo.designation);
          console.log(`Checking card "${card.label}" access: ${hasAccess}`);
          return hasAccess;
        });

        console.log('Filtered Cards after access check:', filteredCards);
        setCards(filteredCards);
      } catch (error) {
        console.error('Error loading department data:', error);
        setCards([]);
      }

      setLoading(false);
    }

    loadData();
  }, [loggedInUserEmail, selectedDept, empDataCSVUrl, dataLinksCSVUrl]);

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>Department: {selectedDept}</Typography>
      <Select
        value={selectedDept}
        onChange={e => setSelectedDept(e.target.value)}
        style={{ marginBottom: 20, minWidth: 200 }}
      >
        {departments.map(dep => (
          <MenuItem key={dep} value={dep}>{dep}</MenuItem>
        ))}
      </Select>

      {loading && <Typography>Loading...</Typography>}
      {!loading && cards.length === 0 && (
        <Typography>No accessible files found for your designation in this department.</Typography>
      )}

      <Grid container spacing={2}>
        {cards.map((card, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <DepartmentCard {...card} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Departments;
