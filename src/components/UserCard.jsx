import React from "react";

const UserCard = ({ val, onDelete }) => {
  console.log("user card rendered....");
  return (
    <div>
      <h1>{val.name.firstname ? val.name.firstname : val.name}</h1>
      <p>{val.phone ? val.phone : "Not provided"}</p>
      <button
        onClick={() => onDelete(val.id)}
        className="p-1 bg-red-500 text-white"
      >
        Delete
      </button>
    </div>
  );
};

export default React.memo(UserCard);
