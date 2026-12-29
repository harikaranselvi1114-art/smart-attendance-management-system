import React, { useState } from 'react'

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Arun', rollNo: '101', status: 'Present' },
    { id: 2, name: 'Kumar', rollNo: '102', status: 'Absent' },
    { id: 3, name: 'Priya', rollNo: '103', status: 'Present' }
  ])

  const [name, setName] = useState('')
  const [rollNo, setRollNo] = useState('')

  const presentCount = students.filter(
    student => student.status === 'Present'
  ).length

  const absentCount = students.length - presentCount

  const percentage = students.length
    ? ((presentCount / students.length) * 100).toFixed(1)
    : 0

  function addStudent(e) {
    e.preventDefault()

    if (!name.trim() || !rollNo.trim()) return

    setStudents([
      ...students,
      {
        id: Date.now(),
        name: name.trim(),
        rollNo: rollNo.trim(),
        status: 'Absent'
      }
    ])

    setName('')
    setRollNo('')
  }

  function changeStatus(id, status) {
    setStudents(students.map(student =>
      student.id === id ? { ...student, status } : student
    ))
  }

  return (
    <div className="app">
      <header>
        <h1>Smart Attendance Management System</h1>
        <p>Manage student attendance easily</p>
      </header>

      <main>
        <section className="dashboard">
          <div className="card">
            <h3>Total Students</h3>
            <h2>{students.length}</h2>
          </div>

          <div className="card">
            <h3>Present</h3>
            <h2>{presentCount}</h2>
          </div>

          <div className="card">
            <h3>Absent</h3>
            <h2>{absentCount}</h2>
          </div>

          <div className="card">
            <h3>Attendance</h3>
            <h2>{percentage}%</h2>
          </div>
        </section>

        <section className="panel">
          <h2>Add Student</h2>

          <form onSubmit={addStudent}>
            <input
              placeholder="Student Name"
              value={name}
              onChange={e => setName(e.target.value)}
            />

            <input
              placeholder="Roll Number"
              value={rollNo}
              onChange={e => setRollNo(e.target.value)}
            />

            <button type="submit">Add Student</button>
          </form>
        </section>

        <section className="panel">
          <h2>Student Attendance</h2>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Student Name</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td>{student.rollNo}</td>
                    <td>{student.name}</td>
                    <td>{student.status}</td>
                    <td>
                      <button
                        className="present"
                        onClick={() => changeStatus(student.id, 'Present')}
                      >
                        Present
                      </button>

                      <button
                        className="absent"
                        onClick={() => changeStatus(student.id, 'Absent')}
                      >
                        Absent
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
