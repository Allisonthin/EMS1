import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { BookOpen, Folder, LayoutGrid, SquareUserRound, Users, FolderKanban, Archive     } from 'lucide-react';

import { Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
 } from '@/components/ui/card';

 const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

const stats = [
    {
        label : 'Dependents',
        icon : Users,
        key : 'totalDependents',
        description : 'Total dependants in your departments',
        color: 'text-blue-500'
    },
    {
        label : 'Projects',
        icon : FolderKanban,
        key : 'totalProjects',
        description : 'Total project',
        color: 'text-green-500'
    },
    {
        label : 'Employees',
        icon : SquareUserRound,
        key : 'totalEmployees',
        description : 'Total employees in your departments',
        color: 'text-purple-500'
    },
    {
        label : 'Assignments',
        icon : Users,
        key : 'totalAssignments',
        description : 'Total assignment in your dependant',
        color: 'text-pink-500'
    },
    // {
    //     label : 'Distinct Project',
    //     icon : BookOpen,
    //     key : 'totalAssignments',
    //     description : 'Total distinct project in your dependant',
    //     color: 'text-yellow-500'
    // },
]

export default function Dashboard(){
    const pageProgs = usePage().props as any;
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title= "Dashboard"/>
            <div className='py-12 min-h-screen '>
                <div className='max-w-7xl mx-auto sm:px-6 lg:px-8'>
                    <div className='mb-8'>
                        <h1 className='text-4xl font-extrabold mb-2 tracking-tight text-primary drop-shadow-lg text-left'>  </h1>{pageProgs.department_name && (
                            <div className='text-xl text-gray-700 dark: text-gray-200 font-semibold text-left mb-2'>
                            <span className='inline-block px-4 py-1 rounded-full  text-primary font-bold shadow-sm'>
                            {pageProgs.department_name}
                            </span>
                        </div>
                        )}
                        <div className='h-1 w-24 '/>

                    </div><div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-8 mb-8 p-4  dark:  rounded-2xl border border-gray-200 dark:border-neutral-800'>
                    {stats.map(({label, icon: Icon, key, description, color}) =>(
                        <Card key= {label} className="transition-all hover:scale-105 hover: shadow-xl">
                            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                                <CardTitle className='text-base font-semibold flex items-center gap-2'>
                                    <Icon className={`w-6 h6 ${color}`}/>
                                    {label}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className='test-4xl font-extrabold mb-1 text-center tracking-tight text-gray-900 dark:text-white drop-shadow'>
                                    {pageProgs[key]}
                                </div>
                                <CardDescription className='text-center text-base'>{description}</CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                    
                    </div>
                </div>
            </div>

        </AppLayout>
    )
}








