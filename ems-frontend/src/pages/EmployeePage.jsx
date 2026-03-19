import React, { useState, useEffect } from 'react';
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';

const EmployeePage = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');

    const { id } = useParams();
    const navigator = useNavigate();

    useEffect(() => {
        if (id) {
            getEmployee(id).then((response) => {
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
            }).catch(error => console.error(error));
        }
    }, [id]);

   const handleSaveOrUpdate = (e) => {
    e.preventDefault();
    const employee = { firstName, lastName, email };
    
    console.log("Submitting Employee Data: ", employee); // Debugging line

    if (id) {
        updateEmployee(id, employee).then((response) => {
            navigator('/employees');
        }).catch(error => console.error("Update Error: ", error));
    } else {
        createEmployee(employee).then((response) => {
            navigator('/employees');
        }).catch(error => {
            console.error("Create Error Detail: ", error.response); 
        });
    }
};
    return (
        <div className='container'>
            <EmployeeForm 
                title={id ? "Update Employee" : "Add Employee"}
                firstName={firstName}
                setFirstName={setFirstName}
                lastName={lastName}
                setLastName={setLastName}
                email={email}
                setEmail={setEmail}
                handleSubmit={handleSaveOrUpdate}
            />
        </div>
    );
};

export default EmployeePage;