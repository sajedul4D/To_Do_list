import React, { useState } from 'react';
import DoneCard from './DoneCard';

const DoneList = ({TaskDone,setShortDate,shortDate}) => {
const [openFilter,setOpenFilter]=useState(false)

const [selectTag,setSelectTag]=useState("")
const tags=[...new Set(TaskDone.map(task=>task.tag))]

const filteredTasks=selectTag ? TaskDone.filter(task=>task.tag === selectTag):TaskDone

   return (
          <div className="flex-1 flex flex-col min-w-0 w-full">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="flex items-center gap-3">
                                    <h2
                                        className="text-lg font-semibold text-gray-900"
                                    >
                                        Done
                                    </h2>
                                    <span
                                        className="text-sm font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full"
                                        >{filteredTasks.length}</span
                                    >
                                </div>
                                <div className="ml-auto flex items-center gap-2">
                                    <div className="relative">
                                        <button onClick={()=>setOpenFilter(prev=>!prev)}
                                            type="button"
                                            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none"
                                            data-menu-toggle="done-filter-menu"
                                        >
                                            <svg
                                                className="w-4 h-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                stroke-width="1.5"
                                            >
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414V19a1 1 0 01-.553.894l-2 1A1 1 0 0110 20v-6.293L3.293 7.293A1 1 0 013 6.586V4z"
                                                ></path>
                                            </svg>
                                            Filter
                                        </button>
                                        <div
                                            className={`absolute right-0 -mt-24 scroll-m-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm text-gray-700 py-2 z-40 ${openFilter ? '' : 'hidden'} z-40`}
                                            id="done-filter-menu"
                                            data-menu
                                        >
                                            <p
                                                className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider"
                                            >
                                                Filter by tag
                                            </p>
                                             <button
                                onClick={() => setSelectTag('')}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                            >
                                All
                            </button>
                                            {tags.length === 0 ?(<span className='p-2 font-mono text-gray-400'>Not Found</span>):tags.map((tag,index)=>(<button key={index}
                                            onClick={()=>setSelectTag(tag)}
                                                type="button"
                                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                                            >
                                                {tag}
                                            </button>)
                                           
                                            ) }
                                        </div>
                                    </div>
                                    <div className="relative">
                                        <button
                                        onClick={()=>setShortDate(shortDate==='asc' ?'desc':'asc')}
                                            type="button"
                                            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none"
                                            data-menu-toggle="done-sort-menu"
                                        >
                                            <svg
                                                className="w-4 h-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                stroke-width="1.5"
                                            >
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    d="M4 6h16M8 12h12M12 18h8"
                                                ></path>
                                            </svg>
                                            Sort
                                        </button>
                                        <div
                                            className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg text-sm text-gray-700 py-2 hidden z-40"
                                            id="done-sort-menu"
                                            data-menu
                                        >
                                            <p
                                                className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider"
                                            >
                                                Sort by date
                                            </p>
                                            <button
                                                type="button"
                                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                                            >
                                                Newest first
                                            </button>
                                            <button
                                                type="button"
                                                className="w-full text-left px-4 py-2 hover:bg-gray-50"
                                            >
                                                Oldest first
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div
                                className="space-y-4 flex-1 overflow-visible lg:overflow-y-auto"
                            >
                               
                                
                      {filteredTasks.length ===0? (<span className='font-serif text-gray-400 text-2xl'>Not Found</span>): filteredTasks.map(done=><DoneCard key={done.id} done={done}></DoneCard>)}
                               
                               
                            </div>
                        </div>
   );
};

export default DoneList;