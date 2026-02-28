"use client"
import { Button } from "@/components/ui/button"
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import WorkflowLink from "@/modules/workflow/ui/component/workflow-link";

import { BookTemplate, CardSim, Contact, Form } from 'lucide-react';
import Link from "next/link";
import React from 'react'
const links = [
    {
        name: "Template",
        href: "/create-template",
        icon: <Form strokeWidth={0.9} size={20} />
    },
    {
        name: "Contacts",
        href: "Contacts",
        icon: <CardSim strokeWidth={0.9} size={20} />
    }
]
const RootNavbar = () => {
    return (
        <aside className="p-2 border-r border-r-neutral-200 h-full">
            <nav className="flex flex-col gap-y-3 mt-29">
                {
                    links.map(({ name, href, icon }, index) => (
                        <LinkItem key={index} href={href} name={name} icon={icon} />
                    ))
                }
                <WorkflowLink />
            </nav>
        </aside>
    )
}

export default RootNavbar;



const LinkItem = ({ href, name, icon }: { href: string, name: string, icon: React.ReactNode }) => {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Link href={href}>
                    <span>
                        {icon}
                    </span>
                </Link>
            </TooltipTrigger>
            <TooltipContent side="right">
                <span>
                    {name}
                </span>
            </TooltipContent>
        </Tooltip>
    )
}