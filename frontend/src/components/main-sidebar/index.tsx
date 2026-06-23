'use client'

import { useSidebar } from "@/context";
import { HomeIcon, MessageCircleMore, XIcon } from "lucide-react";
import React from "react"

interface ISidebarItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    href?: string;
    onClick?: () => void;
}

interface ISidebarProps {
    items?: ISidebarItem[];
    title?: string;
}

const defaultItems: ISidebarItem[] = [
    { id: 'home', label: 'Главная', icon: <HomeIcon />, href: '/' },
    { id: 'chat', label: 'Чат', icon: <MessageCircleMore />, href: '/chat' }
]


export function MainSidebar({ items = defaultItems, title = 'Меню' }: ISidebarProps) {
    const { isOpen, close } = useSidebar();
    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
                    onClick={close}
                    aria-hidden="true"
                />
            )}

            <aside
                className={`
                    fixed top-0 left-0 h-full w-72 bg-white shadow-2xl z-50
                    transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                    flex flex-col
                    `}
                role="navigation"
                aria-label="Sidebar navigation"
            >
                <div
                    className="flex items-center justify-between p-4 border-b border-gray-200 text-gray-700"
                >
                    <h2 className="text-xl italic font-semibold">{title}</h2>
                    <button
                        onClick={close}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                        aria-label="Закрыть меню"
                    >
                        <XIcon />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto p-4">
                    <ul className="spacy-y-2">
                        {items.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={item.href || '#'}
                                    onClick={(e) => {
                                        if (item.onClick) {
                                            e.preventDefault();
                                            item.onClick();
                                        }
                                        close();
                                    }}
                                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                                >
                                    {item.icon && <span className="text-xl">{item.icon}</span>}
                                    <span>{item.label}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="p-4 border-t border-gray-200 text-sm text-gray-500">
                    v1.0.0
                </div>
            </aside>
        </>
    )
}
