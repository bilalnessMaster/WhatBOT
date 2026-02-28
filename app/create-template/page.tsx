import { TemplateForm } from '@/modules/template/ui/components/template-form'
import React from 'react'

const page = () => {
    return (
        <main className='flex justify-center h-screen'>
            <section className='w-1/2 flex justify-center items-center h-full '>
                <TemplateForm />
            </section>
        </main>
    )
}

export default page