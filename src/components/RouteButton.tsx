import { useNavigate } from 'react-router-dom';

interface NavigateButtonProps {
    to: string;
    label: string;
}

export default function RouteButtonComponent({to, label }: NavigateButtonProps) {
    const navigate = useNavigate();
    return (
        <button onClick={() => navigate(to)}>
            {label}
        </button>
    )
}