import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from "@/components/ui/button"
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface Employee {
    employee_id: number;
    department_id: number;
    first_name: string;
    last_name: string;
    project: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Employees',
        href: '/employees',
    },
];
// console.log(breadcrumbs)

const emptyForm = { first_name: '', last_name: '', project: '' };

type FormState = typeof emptyForm & { id?: number };

export default function EmployeeIndex() {
    const { employees } = usePage<{ employees?: Employee[] }>().props;
    const employeeList = employees ?? [];

    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<FormState>(emptyForm);
    const [isEdit, setIsEdit] = useState(false);

    const handleOpenAdd = () => {
        setForm(emptyForm);
        setIsEdit(false);
        setOpen(true);
    };

    const handleOpenEdit = (employee: Employee) => {
        setForm({
            id: employee.employee_id,
            first_name: employee.first_name,
            last_name: employee.last_name,
            project: employee.project,
        });

        setIsEdit(true);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setForm(emptyForm);
        setIsEdit(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEdit && form.id) {
            router.put(`/projects/${form.id}`, form, {
                onSuccess: handleClose,
            });
        } else {
            router.post(`/employees`, form, {
                onSuccess: handleClose,
            });
        }
    };

    const handleDelete = (id: number) => {
        console.log('delete')
        if (window.confirm('Are you sure you want to delete this employee?')) {
            router.delete(`/employees/${id}`);
        }
    };

    console.log(employeeList)

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            
            <Card className="mt-6 mr-2 ml-2 p-6">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="font-bont text-2xl"> Employees </h1>
                    <Button onClick={handleOpenAdd}> Add Employee</Button>
                </div>
                <div>
                    <div className="relative overflow-x-auto">
                        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                            <table className="w-full text-left text-sm text-gray-500 rtl:text-right dark:text-gray-400">
                                <thead className=" text-xs text-gray-700 uppercase text-white">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">
                                            ID
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            First Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Last Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Project
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employeeList.map((employee) => (
                                        <tr
                                            key={employee.employee_id}
                                            className="border-b border-gray-200  dark:border-gray-700 text-white-900"
                                        >
                                            {/* <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap text-gray-900 dark:text-white"> */}
                                            {/* {employee.employee_id} */}
                                            {/* </th> */}
                                            <td className="px-6 py-4">{employee.employee_id}</td>
                                            <td className="px-6 py-4">{employee.first_name}</td>
                                            <td className="px-6 py-4">{employee.last_name}</td>
                                            <td className="px-6 py-4">{employee.project}</td>
                                            <td className="px-6 py-4">
                                                <button
                                                    type="button"
                                                    onClick={() => handleOpenEdit(employee)}
                                                    className="me-2 mb-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800 focus:ring-4 focus:ring-green-300 focus:outline-none dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-900"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(employee.employee_id)}
                                                    className="me-2 mb-2 rounded-lg bg-red-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-800 focus:ring-4 focus:ring-red-300 focus:outline-none dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </Card>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{isEdit ? 'Update Employee' : 'Add employee'}</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit}>
                        <div>
                            <Label htmlFor="first_name">First name</Label>
                            <Input
                                type="text"
                                name="first_name"
                                id="first_name"
                                placeholder="John"
                                required
                                value={form.first_name}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <Label htmlFor="last_name">Last name</Label>
                            <Input
                                name="last_name"
                                type="text"
                                id="last_name"
                                placeholder="Doe"
                                required
                                value={form.last_name}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <Label htmlFor="project">Project</Label>
                            <Input
                                name="project"
                                type="text"
                                id="project"
                                placeholder="HR"
                                required
                                value={form.project}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="flex justify-end gap-2 mt-2">
                            <button
                                type="button"
                                onClick={handleClose}
                                className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-100 hover:text-blue-500"
                                
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="bg-white border border-gray-300 text-black px-4 py-2 rounded hover:bg-gray-100"
                            >
                                {isEdit ? 'Update' : 'Add'}
                            </button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
