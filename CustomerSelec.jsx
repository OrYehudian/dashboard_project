import React, { useState } from "react";
import customers from "./Customers";

function CustomerSelect() {
    const [selected, setSelected] = useState('');

    return (
        <div style = {{textAlign: 'center', margin: '20px', direction: 'rtl'}}>
            <h3>בחר לקוח</h3>
            <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                style = {{padding: '12px', borderRdius: '6px', width: '250px'}}
            >
                <option value="בחר לקוח"></option>
                {customers.map((c) =>(
                    <option key = {c.id} value={c.name}>
                        {c.name} ({c.city})
                    </option>
                ))}
            </select>
            {selected && <p style={{ marginTop: '12px' }}>בחרת את: {selected}</p>}


        </div>
    );
}

export default CustomerSelect;