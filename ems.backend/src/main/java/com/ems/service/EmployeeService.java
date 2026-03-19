package com.ems.service;

import com.ems.dto.EmployeeDto;
import org.springframework.data.domain.Page;

public interface EmployeeService {
    EmployeeDto createEmployee(EmployeeDto employeeDto);

    EmployeeDto getEmployeeById(Long employeeId);

    Page<EmployeeDto> getAllEmployee(int page, int size);

   EmployeeDto updateEmployee(Long employeeId, EmployeeDto updatedEmployee);

   void deleteEmployee(Long employeeId);

}
