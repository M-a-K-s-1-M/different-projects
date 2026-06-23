'use client'

import { useSidebar } from "@/context";
import { MenuIcon } from "lucide-react";

interface IHamburgerBtnProps {
    className?: string;
}

export function HamburgerBtn({ className = '' }: IHamburgerBtnProps) {
    const { isOpen, toggle } = useSidebar();

    return (
        <button
            onClick={toggle}
            className={`
            relative flex flex-col justify-between items-center
            bg-transparent border-0 cursor-pointer group
            ${className}
            `}
            aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isOpen}
        >
            <MenuIcon />
        </button>
    )
}
