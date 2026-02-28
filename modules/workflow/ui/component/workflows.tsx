'use client'
import React from 'react'
import { workFlowNav } from '../../store/open-workflow'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const WorkflowsTemplate = () => {
    const { isOpen } = workFlowNav()
    return (
        <div className={cn('max-w-1/5 w-0 p-0 space-y-1 h-screen border-r border-r-neutral-200 overflow-y-auto transition-all duration-500 opacity-0 delay-200', { 'w-1/5 p-1 opacity-100': isOpen })}>
            {
                isOpen && (
                    <div className='text-nowrap'>
                        <div>
                            <h1 className='font-semibold'>Your work flows</h1>
                        </div>
                        <Worflows />
                    </div>
                )
            }
        </div>
    )
}

export default WorkflowsTemplate;
const workflowsData = [
    {
        id: 1,
        name: "First work flow",
    }
]

const Worflows = () => {

    return (
        <div className='grid gird-cols-1 '>
            {
                workflowsData.map(({ id, name }) => (
                    <Link key={id} href={"id"} className=''>
                        <div className='border border-dashed border-neutral-300 bg-neutral-50 rounded flex h-21 items-center justify-center'>
                            <h1>{name}</h1>
                        </div>
                    </Link>
                ))
            }
        </div>
    )

}



