const { checkAdminPrivileges } = require('../utils/authHelpers');

describe('Auth Utilities Quick Checks', () => {
  
  test('Should pass if user is marked as Admin', () => {
    const fakeAdmin = { role: 'Admin', email: 'test@admin.com' };
    const result = checkAdminPrivileges(fakeAdmin);
    expect(result).toBe(true);
  });
  test('Should block normal customer roles', () => {
    const fakeUser = { role: 'Customer', email: 'test@user.com' };
    const result = checkAdminPrivileges(fakeUser);
    expect(result).toBe(false);
  });
  test('Should handle null or empty user objects safely', () => {
    expect(checkAdminPrivileges(null)).toBe(false);
    expect(checkAdminPrivileges({})).toBe(false);
  });
});