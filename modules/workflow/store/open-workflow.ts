import { create } from "zustand"

interface workFlowProps {
    isOpen: boolean;
    setIsOpen: () => void;
}
export const workFlowNav = create<workFlowProps>((set, get) => ({
    isOpen: false,
    GetWorkFlows: () => {

    },
    setIsOpen: () => {
        const { isOpen } = get()
        set({ isOpen: !isOpen })
    }
}))