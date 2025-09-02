import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from "@/components/ui/button"
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface Assignment {
    assignment_id: number;
    department_id: number;
    dependent_id: string;
    project_id: string;
    assignment_date: string;
}

interface Dependent {
    dependent_id: number;
    department_id: number;
    first_name: string;
    last_name: string;
    assignment: string;
}

interface Project {
    project_id: number;
    department_id: number;
    project_name: string;
    employee_id: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Assignments',
        href: '/assignments',
    },
];

const emptyForm = { dependent_id: '', project_id: '', assignment_date: '' };

type FormState = typeof emptyForm & { id?: number };


export default function EmployeeIndex() {
    const { assignments, dependents, projects } = usePage<{ 
        assignments?: Assignment[];
        dependents?: Dependent[];
        projects?: Project[];

     }>().props;

    const assignmentList = assignments ?? [];
    const dependentList = dependents ?? [];
    const projectList = projects ?? [];

    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<FormState>(emptyForm);
    const [isEdit, setIsEdit] = useState(false);

    const handleOpenAdd = () => {
        setForm(emptyForm);
        setIsEdit(false);
        setOpen(true);
    };

    const handleOpenEdit = (assignment: Assignment) => {
        setForm({
            id: assignment.assignment_id,
            dependent_id: assignment.dependent_id,
            project_id: assignment.project_id,
            assignment_date: assignment.assignment_date,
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
        const payload = {
            ...form,
            dependent_id : form.dependent_id,
            project_id : form.project_id,
        }
        if (isEdit && form.id) {
            router.put(`/assignments/${form.id}`, payload, {
                onSuccess: handleClose,
            });
        } else {
            router.post(`/assignments`, payload, {
                onSuccess: handleClose,
            });
        }
    };

    const handleDelete = (id: number) => {
        console.log('delete')
        if (window.confirm('Are you sure you want to delete this Assignments?')) {
            router.delete(`/assignments/${id}`);
        }
    };

    const getDependentName = (dependent_id: number) =>{
        const dependent = dependentList.find(d => d.dependent_id === dependent_id);
        return dependent ? `${dependent.first_name} ${dependent.last_name}` : dependent_id;
}

    const getProjectName = (project_id: number) =>{
        const project = projectList.find(p => p.project_id === project_id);
        return project ? `${project.project_name}` : project_id;
}

    // console.log(employeeList)

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            
            <Card className="mt-6 mr-2 ml-2 p-6">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="font-bont text-2xl"> Assignment </h1>
                    <Button onClick={handleOpenAdd}> Add Assignment</Button>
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
                                            Dependent
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Project
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Assignment Date
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {assignmentList.map((assignment) => (
                                        <tr
                                            key={assignment.assignment_id}
                                            className="border-b border-gray-200  dark:border-gray-700 text-white-900"
                                        >
                                            {/* <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap text-gray-900 dark:text-white"> */}
                                            {/* {employee.employee_id} */}
                                            {/* </th> */}
                                            <td className="px-6 py-4">{assignment.assignment_id}</td>
                                            <td className="px-6 py-4">{getDependentName(Number(assignment.dependent_id))}</td>
                                            <td className="px-6 py-4">{getProjectName(Number(assignment.project_id))}</td>
                                            <td className="px-6 py-4">{assignment.assignment_date}</td>
                                            <td className="px-6 py-4">
                                                <button
                                                    type="button"
                                                    onClick={() => handleOpenEdit(assignment)}
                                                    className="me-2 mb-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800 focus:ring-4 focus:ring-green-300 focus:outline-none dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-900"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(assignment.assignment_id)}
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
                        <DialogTitle>{isEdit ? 'Update Assignment' : 'Add Assignment'}</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit}>
                        <div>
                            <Label htmlFor="dependent_id">Dependent</Label>
                            <select
                                name="dependent_id"
                                id="dependent_id"
                                required
                                value={form.dependent_id}
                                onChange={handleChange}
                                className=" border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5  dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                                    <option value="" disabled style={{ color: 'gray' }}>
                                    {' '}
                                    Select a Dependent
                                </option>

                                {dependentList.map((dependent) => (
                                    <option
                                        key={dependent.dependent_id}
                                        value={dependent.dependent_id}
                                        style={{ color: 'white', backgroundColor: 'black' }}
                                    >
                                        {dependent.first_name} {dependent.last_name}
                                    </option>

                                    ))}
                                </select>
                        </div>
                        <div>
                            <Label htmlFor="project_id">Project</Label>
                            <select
                                name="project_id"
                                id="project_id"
                                required
                                value={form.project_id}
                                onChange={handleChange}
                                className=" border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5  dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                                    <option value="" disabled style={{ color: 'gray' }}>
                                    {' '}
                                    Select a Project
                                </option>

                                {projectList.map((project) => (
                                    <option
                                        key={project.project_id}
                                        value={project.project_id}
                                        style={{ color: 'white', backgroundColor: 'black' }}
                                    >
                                        {project.project_name}
                                    </option>

                                    ))}
                                </select>
                        </div>
                        <div>
                            <Label htmlFor="assignment_date">Assignment Date</Label>
                            <Input
                                name="assignment_date"
                                type="date"
                                id="assignment_date"
                                className="calendar-icon"
                                required
                                value={form.assignment_date}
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



