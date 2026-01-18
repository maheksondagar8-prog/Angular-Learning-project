/// <reference lib="webworker" />

addEventListener('message', ({ data }) => {
  const response = `worker response to ${data}`;
  postMessage(response);
});

addEventListener('message', ({ data }) => {
  const total = data.reduce((sum: number, v: number) => sum + v, 0);
  postMessage(total);
});

/// <reference lib="webworker" />

addEventListener('message', ({ data }) => {
  const employees = data; // array of employees

  const result = employees.map((emp: any) => {
    const basic = emp.basic;
    const hra = basic * 0.4;
    const allowance = emp.allowance;

    // Deductions
    const pf = basic * 0.12;
    const tax = (basic + hra + allowance) * 0.1;
    const totalDeduction = pf + tax;

    const grossSalary = basic + hra + allowance;
    const netSalary = grossSalary - totalDeduction;

    return {
      empId: emp.empId,
      name: emp.name,
      grossSalary,
      totalDeduction,
      netSalary,
    };
  });

  postMessage(result);
});
