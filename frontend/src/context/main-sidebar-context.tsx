'use client'

import { ISidebarContext, ISidebarState, TSidebarAction } from "@/types"
import { createContext, ReactNode, useContext, useReducer } from "react";

const initialState: ISidebarState = {
    isOpen: false,
}

function sidebarReducer(state: ISidebarState, action: TSidebarAction): ISidebarState {
    switch (action.type) {
        case "TOGGLE":
            return { ...state, isOpen: !state.isOpen };
        case "OPEN":
            return { ...state, isOpen: true };
        case "CLOSE":
            return { ...state, isOpen: false };
        default:
            return state;
    }
}

const SidebarContext = createContext<ISidebarContext | undefined>(undefined);


export function SidebarProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(sidebarReducer, initialState)

    const toggle = () => dispatch({ type: 'TOGGLE' });
    const open = () => dispatch({ type: 'OPEN' });
    const close = () => dispatch({ type: 'CLOSE' });

    const value: ISidebarContext = {
        isOpen: state.isOpen,
        toggle,
        open,
        close,
    }

    return (
        <SidebarContext.Provider value={value}>
            {children}
        </SidebarContext.Provider>
    )
}

export function useSidebar(): ISidebarContext {
    const context = useContext(SidebarContext);
    if (context === undefined) {
        throw new Error('useSidebar muse be used within a SidebarProvider');
    }

    return context;
}