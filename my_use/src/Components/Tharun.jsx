import React, { useState } from 'react'

const Tharun = () => {
  const [students] = useState([
    { id: 1, name: 'Asha Rao', department: 'Computer Science', cgpa: 8.9 },
    { id: 2, name: 'Rahul Kumar', department: 'Electronics', cgpa: 8.2 },
    { id: 3, name: 'Priya Nair', department: 'Mechanical', cgpa: 9.1 },
  ]);

  return (
    <div>
      {students.map((student) => (
        <div key={student.id}>
          <p>Name: {student.name}</p>
          <p>Department: {student.department}</p>
          <p>CGPA: {student.cgpa}</p>
        </div>
      ))}
    </div>
  )
}

export default Tharun