import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {
    const { userData, setUserData } = useContext(AuthContext);

    const [taskTitle, setTaskTitle] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [taskDate, setTaskDate] = useState('');
    const [asignTo, setAsignTo] = useState('');
    const [category, setCategory] = useState('');

    const submitHandler = (e) => {
        e.preventDefault();

        if (!userData?.employees) {
            alert('Employee data not available');
            return;
        }

        // Create the task object locally to avoid state delay issues
        const taskObj = { 
            taskTitle, 
            taskDescription, 
            taskDate, 
            category, 
            active: false, 
            newTask: true, 
            failed: false, 
            completed: false 
        };

        // Create a deep copy of the data
        const data = JSON.parse(JSON.stringify(userData));

        data.employees.forEach(function (elem) {
            if (asignTo === elem.firstName) {
                elem.tasks.push(taskObj);
                elem.taskCounts.newTask += 1;
            }
        });

        setUserData(data);
        
        // Resetting fields
        setTaskTitle('');
        setCategory('');
        setAsignTo('');
        setTaskDate('');
        setTaskDescription('');
    };

    return (
        <div className='p-8 bg-[#1c1c1c] mt-7 rounded-xl shadow-2xl border border-gray-800'>
            <form onSubmit={submitHandler} className='flex flex-wrap w-full items-start justify-between'>
                
                {/* Left Section */}
                <div className='w-full lg:w-1/2 pr-0 lg:pr-10'>
                    <div className='mb-4'>
                        <label className='text-sm text-gray-300 font-medium mb-1.5 block'>Task Title</label>
                        <input
                            value={taskTitle}
                            onChange={(e) => setTaskTitle(e.target.value)}
                            className='text-sm py-2.5 px-4 w-full rounded-lg outline-none bg-transparent border border-gray-600 focus:border-emerald-500 transition-all' 
                            type="text" 
                            placeholder='Design system architecture'
                        />
                    </div>
                    
                    <div className='grid grid-cols-1 md:grid-cols-1 gap-4'>
                        <div className='mb-4'>
                            <label className='text-sm text-gray-300 font-medium mb-1.5 block'>Date</label>
                            <input
                                value={taskDate}
                                onChange={(e) => setTaskDate(e.target.value)}
                                className='text-sm py-2.5 px-4 w-full rounded-lg outline-none bg-transparent border border-gray-600 focus:border-emerald-500 transition-all' 
                                type="date" 
                            />
                        </div>
                        <div className='mb-4'>
                            <label className='text-sm text-gray-300 font-medium mb-1.5 block'>Assign to</label>
                            <input
                                value={asignTo}
                                onChange={(e) => setAsignTo(e.target.value)}
                                className='text-sm py-2.5 px-4 w-full rounded-lg outline-none bg-transparent border border-gray-600 focus:border-emerald-500 transition-all' 
                                type="text" 
                                placeholder='Employee name' 
                            />
                        </div>
                    </div>

                    <div className='mb-4'>
                        <label className='text-sm text-gray-300 font-medium mb-1.5 block'>Category</label>
                        <input
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className='text-sm py-2.5 px-4 w-full rounded-lg outline-none bg-transparent border border-gray-600 focus:border-emerald-500 transition-all' 
                            type="text" 
                            placeholder='Design, Development, etc.' 
                        />
                    </div>
                </div>

                {/* Right Section */}
                <div className='w-full lg:w-2/5 flex flex-col items-start'>
                    <label className='text-sm text-gray-300 font-medium mb-1.5 block'>Description</label>
                    <textarea 
                        value={taskDescription}
                        onChange={(e) => setTaskDescription(e.target.value)} 
                        className='w-full h-56 text-sm py-3 px-4 rounded-lg outline-none bg-transparent border border-gray-600 focus:border-emerald-500 transition-all resize-none'
                        placeholder='Write detailed task instructions here...'
                    ></textarea>
                    
                    <button className='bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-5 rounded-lg text-sm mt-6 w-full transition-all active:scale-95 shadow-lg shadow-emerald-500/10'>
                        Create Task
                    </button>
                </div>
            </form>
        </div>
    )
}

export default CreateTask
