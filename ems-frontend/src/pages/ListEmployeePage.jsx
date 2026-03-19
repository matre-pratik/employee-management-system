import React, { useEffect, useState } from 'react';
import { listEmployees, deleteEmployee } from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const ListEmployeePage = () => {
    const [employees, setEmployees] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const navigator = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, [page]);

    const getAllEmployees = () => {
        listEmployees(page, 5).then((response) => {
            setEmployees(response.data.content);
            setTotalPages(response.data.totalPages);
        }).catch(error => console.error(error));
    };

    const removeEmployee = (id) => {
        if(window.confirm("Are you sure you want to delete?")) {
            deleteEmployee(id).then(() => getAllEmployees())
            .catch(error => console.error(error));
        }
    };

    return (
        <div className='container'>
            <h2 className='text-center'>Employee List</h2>
            <button className='btn btn-primary' onClick={() => navigator('/add-employee')}>
                Add Employee
            </button>
            
            <table>
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map(emp => (
                        <tr key={emp.id}>
                            <td>{emp.firstName}</td>
                            <td>{emp.lastName}</td>
                            <td>{emp.email}</td>
                            <td>
                                <button className='btn btn-info' onClick={() => navigator(`/edit-employee/${emp.id}`)}>Update</button>
                                <button className='btn btn-danger' onClick={() => removeEmployee(emp.id)} style={{marginLeft: '10px'}}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div style={{marginTop: '20px', textAlign: 'center'}}>
                <button className='btn' disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
                <span style={{margin: '0 15px'}}>Page {page + 1} of {totalPages}</span>
                <button className='btn' disabled={page + 1 >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
        </div>
    );
};

export default ListEmployeePage;