import Icon from "@/components/icon";
import Modal from "@/components/Modal";
import { LanguageContext } from "@/context/LanguageContext";
import React, { useContext, useState } from "react";
import "./styles.css";
import { IconButton, Badge, Input, List, Stack, Avatar, Text, Loader } from "rsuite";
import { FilterContext } from "@/context/FilterContext";

type DataItem = {
  // User data fields
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  username?: string;
  photo?: string;
  role?: { name: string };
  // Role data fields
  name?: string;
  description?: string;
  roleType?: string;
  isSystem?: boolean;
  permissions?: { id: number; name: string; description?: string }[];
  // Permission data fields
  resource?: string;
  action?: string;
  scope?: string;
  // Common fields
  id?: number | string;
};

type SearchType = {
  loading?: boolean;
  handleSearchChange: (e: string) => void;
  showUserPhoto?: boolean;
  children?: React.ReactNode;
  isFound?: boolean;
  type?: string;
  data?: DataItem[];
  onSearch: (e: string) => void;
  renderMenu?: (item: DataItem) => React.ReactNode;
  onSelect?: (value: string, item: DataItem) => void;
  placeholder?: string;
  open?: boolean;
  onClose?: () => void;
  onOpen?: () => void;
};

const SearchFilter: React.FC<SearchType> = ({
  handleSearchChange,
  loading,
  data = [],
  onSearch,
  renderMenu,
  onSelect,
  placeholder,
}) => {
  const { translation } = useContext(LanguageContext);
  const [modal, setModal] = useState(false);
  const [localSearchValue, setLocalSearchValue] = useState('');
  const { filters } = useContext(FilterContext);

  const handleSearchInputChange = (value: string) => {
    setLocalSearchValue(value);
    handleSearchChange(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  // Detect data type based on the first item's structure
  const getDataType = () => {
    if (data.length === 0) return 'unknown';
    const firstItem = data[0];
    
    // Check if it's role data
    if (Object.hasOwn(firstItem, 'roleType') || Object.hasOwn(firstItem, 'isSystem') || 
        (Object.hasOwn(firstItem, 'name') && Object.hasOwn(firstItem, 'description') && !Object.hasOwn(firstItem, 'firstName'))) {
      return 'role';
    }
    
    // Check if it's permission data
    if (Object.hasOwn(firstItem, 'resource') && Object.hasOwn(firstItem, 'action')) {
      return 'permission';
    }
    
    // Default to user data
    return 'user';
  };

  const handleItemSelect = (item: DataItem) => {
    const dataType = getDataType();
    let displayValue = '';
    
    switch (dataType) {
      case 'role':
        displayValue = item.name || '';
        break;
      case 'permission':
        displayValue = item.name || '';
        break;
      default: // user
        displayValue = `${item.firstName || ''} ${item.lastName || ''}`.trim();
        break;
    }
    
    setLocalSearchValue(displayValue);
    if (onSelect) {
      onSelect(displayValue, item);
    }
    setModal(false);
  };

  console.log("data", data);

  // Enhanced search logic to handle different data types
  const filteredData = data.filter((item: DataItem) => {
    // Show all items when no search term
    if (!localSearchValue || localSearchValue.trim() === '') return true;
    
    const searchTerm = localSearchValue.toLowerCase().trim();
    const dataType = getDataType();

    // Split search term into words for better matching
    const searchWords = searchTerm.split(/\s+/).filter(word => word.length > 0);
    
    switch (dataType) {
      case 'role': {
        const roleName = (item.name || '').toLowerCase();
        const roleDescription = (item.description || '').toLowerCase();
        const roleType = (item.roleType || '').toLowerCase();
        const roleTypeFormatted = roleType.replace(/_/g, ' '); // Convert "agency_notary" to "agency notary"
        
        // For single word searches
        if (searchWords.length === 1) {
          const word = searchWords[0];
          return (
            roleName.includes(word) ||
            roleDescription.includes(word) ||
            roleType.includes(word) ||
            roleTypeFormatted.includes(word)
          );
        }
        
        // For multi-word searches
        const allWordsInRole = searchWords.every(word => 
          roleName.includes(word) || roleDescription.includes(word) || 
          roleType.includes(word) || roleTypeFormatted.includes(word)
        );
        
        const exactRoleMatch = (
          roleName.includes(searchTerm) ||
          roleDescription.includes(searchTerm) ||
          roleType.includes(searchTerm) ||
          roleTypeFormatted.includes(searchTerm)
        );

        return allWordsInRole || exactRoleMatch;
      }

      case 'permission': {
        const permissionName = (item.name || '').toLowerCase();
        const permissionDescription = (item.description || '').toLowerCase();
        const resource = (item.resource || '').toLowerCase();
        const action = (item.action || '').toLowerCase();
        
        if (searchWords.length === 1) {
          const word = searchWords[0];
          return (
            permissionName.includes(word) ||
            permissionDescription.includes(word) ||
            resource.includes(word) ||
            action.includes(word)
          );
        }
        
        const allWordsInPermission = searchWords.every(word => 
          permissionName.includes(word) || permissionDescription.includes(word) || 
          resource.includes(word) || action.includes(word)
        );
        
        const exactPermissionMatch = (
          permissionName.includes(searchTerm) ||
          permissionDescription.includes(searchTerm) ||
          resource.includes(searchTerm) ||
          action.includes(searchTerm)
        );

        return allWordsInPermission || exactPermissionMatch;
      }

      default: { // user data
        const firstName = (item.firstName || '').toLowerCase();
        const lastName = (item.lastName || '').toLowerCase();
        const email = (item.email || '').toLowerCase();
        const phoneNumber = (item.phoneNumber || '').toLowerCase();
        const fullName = `${firstName} ${lastName}`.trim();
        const username = (item.username || '').toLowerCase();

        // If single word, check against all fields
        if (searchWords.length === 1) {
          const word = searchWords[0];
          return (
            firstName.includes(word) ||
            lastName.includes(word) ||
            email.includes(word) ||
            phoneNumber.includes(word) ||
            username.includes(word)
          );
        }
        
        // For multi-word searches, check if all words can be found in the full name or email
        const allWordsInFullName = searchWords.every(word => 
          fullName.includes(word)
        );
        
        const allWordsInEmail = searchWords.every(word => 
          email.includes(word)
        );

        // Also check if search term as a whole appears in any field
        const exactMatch = (
          firstName.includes(searchTerm) ||
          lastName.includes(searchTerm) ||
          fullName.includes(searchTerm) ||
          email.includes(searchTerm) ||
          phoneNumber.includes(searchTerm) ||
          username.includes(searchTerm)
        );

        return allWordsInFullName || allWordsInEmail || exactMatch;
      }
    }
  });

  console.log("filteredData", filteredData);

  const getModalTitle = () => {
    const dataType = getDataType();
    switch (dataType) {
      case 'role':
        return translation.search_roles || 'Search Roles';
      case 'permission':
        return translation.search_permissions || 'Search Permissions';
      default:
        return translation.search || 'Search Users';
    }
  };

  const getNoResultsMessage = () => {
    const dataType = getDataType();
    switch (dataType) {
      case 'role':
        return `No roles found for "${localSearchValue}"`;
      case 'permission':
        return `No permissions found for "${localSearchValue}"`;
      default:
        return `No users found for "${localSearchValue}"`;
    }
  };

  const getSearchPromptMessage = () => {
    const dataType = getDataType();
    switch (dataType) {
      case 'role':
        return 'Start typing to search roles...';
      case 'permission':
        return 'Start typing to search permissions...';
      default:
        return 'Start typing to search users...';
    }
  };

  const renderDefaultItem = (item: any) => {
    const dataType = getDataType();
    
    switch (dataType) {
      case 'role':
        return (
          <Stack spacing={12} alignItems="center">
            <Stack.Item>
              <Avatar 
                size="sm" 
                circle
                style={{ backgroundColor: item.isSystem ? '#078ece' : '#52c41a' }}
              >
                {(item.name?.charAt(0) || 'R').toUpperCase()}
              </Avatar>
            </Stack.Item>
            <Stack.Item style={{ flex: 1 }}>
              <div>
                <Text weight="semibold" size="sm">
                  {item.name}
                </Text>
                <Text size="xs" style={{ display: 'block', color: '#666' }}>
                  {item.description || 'No description'}
                </Text>
                <Text size="xs" style={{ display: 'block', color: '#888' }}>
                  {item.isSystem ? 'System Role' : 'Custom Role'} • {item.roleType?.replace(/_/g, ' ') || 'Unknown Type'}
                </Text>
                {item.permissions && (
                  <Text size="xs" style={{ display: 'block', color: '#888' }}>
                    {item.permissions.length} permission{item.permissions.length !== 1 ? 's' : ''}
                  </Text>
                )}
              </div>
            </Stack.Item>
          </Stack>
        );

      case 'permission':
        return (
          <Stack spacing={12} alignItems="center">
            <Stack.Item>
              <Avatar 
                size="sm" 
                circle
                style={{ backgroundColor: '#722ed1' }}
              >
                {(item.name?.charAt(0) || 'P').toUpperCase()}
              </Avatar>
            </Stack.Item>
            <Stack.Item style={{ flex: 1 }}>
              <div>
                <Text weight="semibold" size="sm">
                  {item.name}
                </Text>
                {item.description && (
                  <Text size="xs" style={{ display: 'block', color: '#666' }}>
                    {item.description}
                  </Text>
                )}
                <Text size="xs" style={{ display: 'block', color: '#888' }}>
                  {item.action} • {item.resource} • {item.scope}
                </Text>
              </div>
            </Stack.Item>
          </Stack>
        );

      default: // user data
        return (
          <Stack spacing={12} alignItems="center">
            <Stack.Item>
              <Avatar 
                src={item.photo} 
                size="sm" 
                circle
                style={{ backgroundColor: '#078ece' }}
              >
                {(item.firstName?.charAt(0) || '').toUpperCase()}
                {(item.lastName?.charAt(0) || '').toUpperCase()}
              </Avatar>
            </Stack.Item>
            <Stack.Item style={{ flex: 1 }}>
              <div>
                <Text weight="semibold" size="sm">
                  {item.firstName || item.username} {item.lastName || ''}
                </Text>
                <Text size="xs" style={{ display: 'block', color: '#666' }}>
                  {item.email}
                </Text>
                {item.phoneNumber && (
                  <Text size="xs" style={{ display: 'block', color: '#666' }}>
                    {item.phoneNumber}
                  </Text>
                )}
                {item.role?.name && (
                  <Text size="xs" style={{ display: 'block', color: '#888' }}>
                    Role: {item.role.name}
                  </Text>
                )}
              </div>
            </Stack.Item>
          </Stack>
        );
    }
  };

  return (
    <div className="searchModal">
      {filters.search !== "" ? (
        <Badge>
          <IconButton
            circle
            icon={<Icon name="search" />}
            onClick={() => setModal(true)}
            size="sm"
          />
        </Badge>
      ) : (
        <IconButton
          circle
          icon={<Icon name="search" />}
          onClick={() => setModal(true)}
          size="sm"
        />
      )}
      
      <Modal
        show={modal}
        title={getModalTitle()}
        handleClose={() => setModal(false)}
        size="sm"
      >
        <div style={{ padding: '1.5rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <Input
              placeholder={placeholder || 'Search...'}
              value={localSearchValue}
              onChange={handleSearchInputChange}
              style={{ width: '100%' }}
              size="lg"
            />
          </div>

          {loading ? (
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              height: '200px' 
            }}>
              <Loader size="md" content="Searching..." />
            </div>
          ) : (
            <div style={{ 
              maxHeight: '400px', 
              overflowY: 'auto',
              border: '1px solid #e5e5e5',
              borderRadius: '6px'
            }}>
              {filteredData.length > 0 ? (
                <List hover>
                  {filteredData.map((item: any, index: number) => (
                    <List.Item 
                      key={item.id || index} 
                      index={index}
                      style={{ 
                        cursor: 'pointer',
                        padding: '12px 16px',
                        borderBottom: index < filteredData.length - 1 ? '1px solid #f0f0f0' : 'none'
                      }}
                      onClick={() => handleItemSelect(item)}
                    >
                      {renderMenu ? renderMenu(item) : renderDefaultItem(item)}
                    </List.Item>
                  ))}
                </List>
              ) : localSearchValue ? (
                <div style={{ 
                  padding: '2rem', 
                  textAlign: 'center', 
                  color: '#999' 
                }}>
                  <Text>{getNoResultsMessage()}</Text>
                </div>
              ) : (
                <div style={{ 
                  padding: '2rem', 
                  textAlign: 'center', 
                  color: '#999' 
                }}>
                  <Text>{getSearchPromptMessage()}</Text>
                </div>
              )}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default SearchFilter;
