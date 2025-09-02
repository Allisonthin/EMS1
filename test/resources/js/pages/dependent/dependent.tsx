import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

interface Dependent {
    dependent_id: number;
    department_id: number;
    first_name: string;
    last_name: string;
    assignment: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dependents',
        href: '/dependents',
    },
];

// console.log(breadcrumbs)

const emptyForm = { first_name: '', last_name: '', assignment: '' };

type FormState = typeof emptyForm & { id?: number };

export default function DependentIndex() {
    // usePage() gives you the data passed from Laravel to your Inertia component.
    // .props contains all the props you sent from Laravel with Inertia::render().
    const { dependents } = usePage<{ dependents?: Dependent[] }>().props;
    const dependentList = dependents ?? [];

    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<FormState>(emptyForm);
    const [isEdit, setIsEdit] = useState(false);

    const handleOpenAdd = () => {
        setForm(emptyForm);
        setIsEdit(false);
        setOpen(true);
    };

    const handleOpenEdit = (dependent: Dependent) => {
        setForm({
            id: dependent.dependent_id,
            first_name: dependent.first_name,
            last_name: dependent.last_name,
            assignment: dependent.assignment,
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
            router.put(`/dependents/${form.id}`, form, {
                onSuccess: handleClose,
            });
        } else {
            router.post(`/dependents`, form, {
                onSuccess: handleClose,
            });
        }
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this dependents?')) {
            router.delete(`/dependents/${id}`);
        }
    };
    console.log(dependentList)
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Card className="mt-6 mr-2 ml-2 p-6">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="font-bont text-2xl"> Dependents </h1>
                    <Button onClick={handleOpenAdd}> Add Dependents</Button>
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
                                            Assignment
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {dependentList.map((dependent) => (
                                        
                                        <tr
                                            key={dependent.dependent_id}
            
                                            className="border-b border-gray-200  dark:border-gray-700 text-white-900"
                                        >
                                            {/* <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap text-gray-900 dark:text-white"> */}
                                            {/* {employee.employee_id} */}
                                            {/* </th> */}
                                            <td className="px-6 py-4">{dependent.dependent_id}</td>
                                            <td className="px-6 py-4">{dependent.first_name}</td>
                                            <td className="px-6 py-4">{dependent.last_name}</td>
                                            <td className="px-6 py-4">{dependent.assignment}</td>
                                            <td className="px-6 py-4">
                                                <button
                                                    type="button"
                                                    onClick={() => handleOpenEdit(dependent)}
                                                    className="me-2 mb-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800 focus:ring-4 focus:ring-green-300 focus:outline-none dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-900"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(dependent.dependent_id)}
                                                    className="me-2 mb-2 rounded-lg bg-red-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-800 focus:ring-4 focus:ring-red-300 focus:outline-none dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                    
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </Card>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{isEdit ? 'Update Dependent' : 'Add dependent'}</DialogTitle>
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
                            <Label htmlFor="assignment">Assignment</Label>
                            <Input
                                name="assignment"
                                type="text"
                                id="assignment"
                                placeholder="HR"
                                required
                                value={form.assignment}
                                onChange={handleChange}
                            />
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
