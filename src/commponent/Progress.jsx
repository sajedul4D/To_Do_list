import React, { useState } from 'react';
import ProgressCard from './ProgressCard';

const Progress = ({ TaskProgress,setShortDate,shortDate }) => {

    const [openFilter, setOpenFilter] = useState(false);
    const [selectTag, setSelectTag] = useState('');

    
    const tags = [...new Set(TaskProgress.map(task => task.tag))];

   
    const filteredTasks = selectTag
        ? TaskProgress.filter(task => task.tag === selectTag)
        : TaskProgress;

    return (
        <div className="flex-1 flex flex-col min-w-0 w-full">

          
            <div className="flex items-center gap-3 mb-6">

                <h2 className="text-lg font-semibold text-gray-900">
                    In Progress
                </h2>

                <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                    {filteredTasks.length}
                </span>

              
                <div className="ml-auto flex items-center gap-2">

                  
                    <div className="relative">

                        <button
                            onClick={() => setOpenFilter(prev => !prev)}
                            type="button"
                            className="px-3 py-1.5 text-sm border rounded-lg"
                        >
                            Filter
                        </button>

                       
                        <div className={`absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm py-2 z-40 ${openFilter ? '' : 'hidden'}`}>

                            <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase">
                                Filter by tag
                            </p>

                           
                            <button
                                onClick={() => setSelectTag('')}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                            >
                                All
                            </button>

                          
                            {tags.length === 0 ? (
                                <span className="p-2 text-gray-400 font-bold">
                                    Not Found
                                </span>
                            ) : (
                                tags.map((tag, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectTag(tag)}
                                        className="w-full text-left px-4 py-2 hover:bg-gray-50"
                                    >
                                        {tag}
                                    </button>
                                ))
                            )}

                        </div>

                    </div>

                   
                    <div className="relative">
                        <button
                      onClick={()=>setShortDate(shortDate==='asc' ?'desc':'asc')}
                            type="button"
                            className="px-3 py-1.5 text-sm border rounded-lg"
                        >
                            Sort
                        </button>
                    </div>

                </div>

            </div>

            {/* TASK LIST */}
            <div className="space-y-4 flex-1 overflow-visible lg:overflow-y-auto">

                {filteredTasks.length === 0 ? (
                    <p className="text-center text-gray-500">
                        Not Found
                    </p>
                ) : (
                    filteredTasks.map(progress => (
                        <ProgressCard
                            key={progress.id}
                            progress={progress}
                        />
                    ))
                )}

            </div>

        </div>
    );
};

export default Progress;