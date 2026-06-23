export interface ISidebarContext {
    isOpen: boolean,
    toggle: () => void,
    open: () => void,
    close: () => void,
}

export type TSidebarAction =
    | { type: 'TOGGLE' }
    | { type: 'OPEN' }
    | { type: 'CLOSE' };

export interface ISidebarState {
    isOpen: boolean;
}

