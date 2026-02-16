
export const ROLES = {
    MEMBER: 'MEMBER',
    STAFF: 'STAFF',
    ADMIN: 'ADMIN'
};

export const isAdmin = (user) => {
    if (!user) return false;
    return user.role === ROLES.ADMIN || user.is_staff || user.is_superuser;
};

export const isStaff = (user) => {
    if (!user) return false;
    return user.role === ROLES.STAFF;
};

export const isMember = (user) => {
    if (!user) return false;
    return user.role === ROLES.MEMBER;
};

export const isStaffOrAdmin = (user) => {
    return isStaff(user) || isAdmin(user);
};

export const canManageClasses = (user) => {
    return isStaffOrAdmin(user);
};

export const canMarkAttendance = (user) => {
    return isStaffOrAdmin(user);
};

export const canViewReports = (user) => {
    return isAdmin(user);
};

export const canManageMemberships = (user) => {
    return isAdmin(user);
};

export const canBookClasses = (user) => {
    return isMember(user);
};

export const getDashboardRoute = (user) => {
    if (isAdmin(user)) return '/admin/dashboard';
    if (isStaff(user)) return '/staff/dashboard';
    return '/dashboard';
};
