import React from "react";
const FleetCard =React.memo (function FleetCard({
    fleet,
    onUpdateDriver,
    onToggle,
    onDelete,
}) {
    return (
        <div style={{border: "1px solid black", padding:"10px", margin:"10px"}}>
            <p><b>Vehicle Reg:</b>{fleet.regNo}</p>
            <p><b>Category:</b>{fleet.category}</p>
            <p><b>Driver:</b>{fleet.driver}</p>
            <p><b>Status:</b>{fleet.available ? "Available" : "Unavailable"}</p>

            <button onClick={() => onUpdateDriver(fleet.id)}>Update Driver</button>
            <button onClick={() => onToggle(fleet.id)}>Toggle Availability</button>
            <button onClick={() => onDelete(fleet.id)}>Delete</button>

        </div>
    );
});

export default FleetCard;