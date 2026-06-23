'use client'

import { useSidebar } from "@/context";

interface IHamburgerBtnProps {
    className?: string;
}

export function HamburgerBtn({ className = '' }: IHamburgerBtnProps) {
    const { isOpen, toggle } = useSidebar();

    return (
        <button
            onClick={toggle}
            className={`
            relative w-10 h-8 flex flex-col justify-between items-center
            p-1 bg-transparent border-0 cursor-pointer group
            ${className}
            `}
            aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isOpen}
        >
            {[0, 1, 2].map((index) => (
                <span
                    key={index}
                    className={`
                    w-full h-0.5 bg-gray-800 rounded-full
                    transition-all duration-300 ease-in-out
                    ${isOpen
                            ? index === 0
                                ? 'rotate-45 translate-y-1.5'
                                : index === 1
                                    ? 'opacity-0'
                                    : '-rotate-45 -translate-y-2'
                            : ''
                        }
                    `}
                />
            ))}
        </button>
    )
}
