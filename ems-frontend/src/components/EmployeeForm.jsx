import React from 'react';

const EmployeeForm = ({ firstName, setFirstName, lastName, setLastName, email, setEmail, handleSubmit, title }) => {
    return (
        <div className='card'>
            <h2 className='text-center'>{title}</h2>
            <div className='card-body'>
                <form onSubmit={handleSubmit}>
                    <div className='form-group'>
                        <label className='form-label'>First Name:</label>
                        <input 
                            type='text' 
                            placeholder='Enter First Name' 
                            value={firstName}
                            className='form-control' 
                            onChange={(e) => setFirstName(e.target.value)} 
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label className='form-label'>Last Name:</label>
                        <input 
                            type='text' 
                            placeholder='Enter Last Name' 
                            value={lastName}
                            className='form-control' 
                            onChange={(e) => setLastName(e.target.value)} 
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label className='form-label'>Email:</label>
                        <input 
                            type='email' 
                            placeholder='Enter Email' 
                            value={email}
                            className='form-control' 
                            onChange={(e) => setEmail(e.target.value)} 
                            required
                        />
                    </div>

                    <div className='form-actions'>
                        <button type='submit' className='btn btn-success'>Submit</button>
                        <button type='button' className='btn btn-danger' style={{marginLeft: '10px'}} onClick={() => window.history.back()}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EmployeeForm;