import React, { useContext } from 'react';
import { Menu } from 'antd';
import { Link } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';

const SideMenu: React.FC = () => {
  const { user } = useContext(UserContext);

  return (
    <Menu>
      {/* ...existing menu items... */}
      {/* Removed workflows menu item */}
      {/* ...existing menu items... */}
    </Menu>
  );
};

export default SideMenu; 