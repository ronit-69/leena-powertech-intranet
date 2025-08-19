import Papa from 'papaparse';
import axios from 'axios';

// Department column indexes in EMPLOYEE DATA tab for email and designation
const employeeDeptColumns = {
  HR: { email: 3, designation: 4 },               // D=3, E=4
  IT: { email: 8, designation: 9 },              // J=9, K=10
  PROCUREMENT: { email: 13, designation: 14 },    // P=15, Q=16
  'BUSINESS DEVELOPMENT': { email: 18, designation: 19 }, // V=21, W=22
  ACCOUNTS: { email: 23, designation: 24 }        // AB=27, AC=28 (adjust these if needed)
};

// Department card columns in DATA LINKS tab (same as before)
const departmentCardColumns = {
  HR: { label: 1, description: 2, link: 3, access: 4 },
  IT: { label: 6, description: 7, link: 8, access: 9 },
  PROCUREMENT: { label: 11, description: 12, link: 13, access: 14 },
  'BUSINESS DEVELOPMENT': { label: 16, description: 17, link: 18, access: 19 },
  ACCOUNTS: { label: 21, description: 22, link: 23, access: 24 }
};

// Fetch employee data and build email lookup
export async function fetchEmployeeData(csvUrlEmp) {
  try {
    const response = await axios.get(csvUrlEmp);
    const parsed = Papa.parse(response.data, { header: false });
    const rows = parsed.data.slice(6); // skip 6 header rows (start from row 7)

    const emailLookup = {};

    rows.forEach(row => {
      for (const dept in employeeDeptColumns) {
        const cols = employeeDeptColumns[dept];
        const email = row[cols.email];
        const designation = row[cols.designation];
        if (email) {
          emailLookup[email.toLowerCase()] = {
            department: dept,
            designation: designation ? designation.toLowerCase().trim() : ''
          };
        }
      }
    });
    return emailLookup;

  } catch (error) {
    console.error("Error fetching employee data:", error);
    return {};
  }
}

// Fetch department data cards and filter by access later
export async function fetchDepartmentData(csvUrlDept, department) {
  try {
    const response = await axios.get(csvUrlDept);
    const parsed = Papa.parse(response.data, { header: false });
    const rows = parsed.data.slice(6); // skip first 6 rows of headers

    const cols = departmentCardColumns[department];
    if (!cols) return [];

    return rows.map(row => ({
      label: row[cols.label] || '',
      description: row[cols.description] || '',
      link: row[cols.link] || '',
      access: row[cols.access] || ''
    })).filter(card => card.label); // filter empty label cards

  } catch (error) {
    console.error("Error fetching department data:", error);
    return [];
  }
}
