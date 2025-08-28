import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
    onClose: () => void;
}

const Dismiss = ({children, onClose} : Props) => {
    return (
        <div className="alert alert-primary alert-warning alert-dismissible fade show" role="alert">
            {children}
            <button type="button" className="close" onClick={onClose} aria-label="Close">
                <span aria-hidden="true">&times;</span>
            </button>
        </div>
    )
}

export default Dismiss;