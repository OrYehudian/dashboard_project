import React, { useState } from 'react';
import './Dashboard.css';
import Button from '@mui/material/Button';
import Customers from './Customers';

function Dashboard() {
    return (
        <><div className="dashboard-container">
            <h2>ניהול לקוחות</h2>
        </div><div className='buttons-container'>
                <Button variant="contained">לקוחות</Button>
                <Button variant="contained">הזמנות</Button>
                <Button variant="contained" >מוצרים</Button>

            </div></>

    );

}

    
export default Dashboard;