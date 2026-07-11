function checkAdminPrivileges(user) {
  if (!user || typeof user !== 'object') {
    return false;
  }
  return user.role === 'Admin';
}

module.exports = { checkAdminPrivileges };