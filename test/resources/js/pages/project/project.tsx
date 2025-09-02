import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
// import { Select } from '@/components/ui/select';

interface Project {
    project_id: number;
    department_id: number;
    project_name: string;
    employee_id: string;
}

interface Employee {
    employee_id: number;
    first_name: string;
    last_name: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Projects',
        href: '/projects',
    },
];

const emptyForm = { project_name: '', employee_id: '' };

type FormState = typeof emptyForm & { id?: number };

export default function ProjectIndex() {
    const { projects, employees } = usePage<{ projects?: Project[]; employees?: Employee[] }>().props;
    const projectList = projects ?? [];
    const employeeList = employees ?? [];

    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<FormState>(emptyForm);
    const [isEdit, setIsEdit] = useState(false);

    const handleOpenAdd = () => {
        setForm(emptyForm);
        setIsEdit(false);
        setOpen(true);
    };

    const handleOpenEdit = (project: Project) => {
        setForm({
            id: project.project_id,
            project_name: project.project_name,
            employee_id: project.employee_id,
        });

        setIsEdit(true);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setForm(emptyForm);
        setIsEdit(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const payload = { ...form, employee_id: form.employee_id };

        if (isEdit && form.id) {
            router.put(`/projects/${form.id}`, payload, {
                onSuccess: handleClose,
            });
        } else {
            router.post(`/projects`, payload, {
                onSuccess: handleClose,
            });
        }
    };

    const handleDelete = (id: number) => {
        console.log('delete');
        if (window.confirm('Are you sure you want to delete this project?')) {
            router.delete(`/projects/${id}`);
        }
    };

    const getEmployeeName = (employee_id: string) => {
        const employee = employeeList.find((e) => String(e.employee_id) === String(employee_id));
        return employee ? `${employee.first_name} ${employee?.last_name}` : 'Unknown Employee';
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Card className="mt-6 mr-2 ml-2 p-6">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="font-bont text-2xl"> Project </h1>
                    <Button onClick={handleOpenAdd}> Add Project</Button>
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
                                            Project Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Employee
                                        </th>

                                        <th scope="col" className="px-6 py-3">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {projectList.map((project) => (
                                        <tr
                                            key={project.project_id}
                                            className="border-b border-gray-200 dark:border-gray-700 text-white-900"
                                        >
                                            {/* <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap text-gray-900 dark:text-white"> */}
                                            {/* {employee.employee_id} */}
                                            {/* </th> */}
                                            <td className="px-6 py-4">{project.project_id}</td>
                                            <td className="px-6 py-4">{project.project_name}</td>
                                            <td className="px-6 py-4">{getEmployeeName(project.employee_id)}</td>

                                            <td className="px-6 py-4">
                                                <button
                                                    type="button"
                                                    onClick={() => handleOpenEdit(project)}
                                                    className="me-2 mb-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800 focus:ring-4 focus:ring-green-300 focus:outline-none dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-900"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(project.project_id)}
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
                        <DialogTitle>{isEdit ? 'Update Project' : 'Add Project'}</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit}>
                        <div>
                            <Label htmlFor="project_name">Project Name</Label>
                            <Input
                                type="text"
                                name="project_name"
                                id="project_name"
                                placeholder="EMS"
                                required
                                value={form.project_name}
                                className='mb-3'
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <Label htmlFor="employee_id" >Employee</Label>
                            <select name="employee_id" id="employee_id"
                             onChange={handleChange} value={form.employee_id} required className=" border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5  dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                                <option value="" disabled style={{ color: 'gray' }}>
                                    {' '}
                                    Select an Employee
                                </option>

                                {employeeList.map((employee) => (
                                    <option
                                        key={employee.employee_id}
                                        value={employee.employee_id}
                                        style={{ color: 'white', backgroundColor: 'black' }}
                                    >
                                        {employee.first_name} {employee.last_name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="mt-2 flex justify-end gap-2">
                            <button type="button" onClick={handleClose} className="rounded border border-gray-300 px-4 py-2 hover:bg-gray-100 hover:text-blue-500">
                                Cancel
                            </button>
                            <button type="submit" className="rounded border border-gray-300 bg-white px-4 py-2 text-black hover:bg-gray-100">
                                {isEdit ? 'Update' : 'Add'}
                            </button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
