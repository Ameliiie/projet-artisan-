
import { Navigate } from 'react-router-dom';
import { getStoredUser } from '../services/authService';

function ProtectedRoute({ children, allowedRole }) {

    const user = getStoredUser();

    // Vérifier si l'utilisateur est connecté
    if (!user) {
        return <Navigate to="/connexion" replace />;
    }

    // Vérifier si son rôle est autorisé
    if (allowedRole && user.role !== allowedRole) {
        return <Navigate to="/" replace />;
    }

    // Si les vérifications sont réussies, afficher la page
    return children;
}

export default ProtectedRoute;
