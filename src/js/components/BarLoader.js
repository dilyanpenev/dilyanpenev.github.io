import { useLocation } from 'react-router-dom';

function BarLoader() {
    const { pathname } = useLocation();
    return <div key={pathname} className="bar-loader" />;
}

export default BarLoader;
