'use client'
import { Workflow } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { workFlowNav } from "../../store/open-workflow"

const WorkflowLink = () => {
    const {setIsOpen} = workFlowNav()
    return (
        <div>
            <Tooltip >
                <TooltipTrigger className="cursor-pointer" asChild>
                    <button className="cursor-pointer" onClick={setIsOpen} >
                        <Workflow size={20} strokeWidth={.9} />
                    </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                    <span>
                        Workflow
                    </span>
                </TooltipContent>
            </Tooltip>


        </div>
    )
}

export default WorkflowLink