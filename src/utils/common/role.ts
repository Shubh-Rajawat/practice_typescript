import { getStorage } from "../storage";

export const defineRole = async () => {
  const userData = await getStorage();

  let role;

  if (
    userData &&
    userData.user &&
    userData.user.role &&
    userData.user.role.roleId
  ) {
    role = [userData.user.role.roleType];
  }

  return {
    role
  };
};
