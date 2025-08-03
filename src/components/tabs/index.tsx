import { useEffect, useState } from "react";
import Nav from 'react-bootstrap/Nav';
import Tab from 'react-bootstrap/Tab';
import "./style.css";

interface TabOption {
  title: string;
  data: React.ReactNode;
}

interface CustomTabsProps {
  options: TabOption[];
  activeTab?: string;
  getTab?: (key: string | null) => void;
  className?: string;
  styles?: React.CSSProperties;
}

const CustomTabs: React.FC<CustomTabsProps> = ({
  options,
  activeTab,
  getTab,
  className = "",
  styles
}) => {
  const [key, setKey] = useState<string>(
    options.length > 0 ? options[0]?.title?.toLowerCase() : ''
  );

  useEffect(() => {
    if (activeTab) {
      setKey(activeTab);
    }
    getTab?.(activeTab || null);
  }, [activeTab]);

  const handleSelect = (k: string | null) => {
    if (k) {
      setKey(k);
      getTab?.(k);
    }
  };

  return (
    <Tab.Container
      id="controlled-tab-example"
      activeKey={key}
      onSelect={handleSelect}
    >
      <Nav variant="pills" className={`tab gap-1 gap-md-3 flex-nowrap ${className}`} style={styles}>
        {options.map((item, index) => (
          <Nav.Item key={`nav-${item.title}-${index}`}>
            <Nav.Link eventKey={item.title.toLowerCase()}>
              {item.title}
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>
      <Tab.Content>
        {options.map((item, index) => (
          <Tab.Pane
            key={`pane-${item.title}-${index}`}
            eventKey={item.title.toLowerCase()}
            mountOnEnter
            unmountOnExit
          >
            {item.data}
          </Tab.Pane>
        ))}
      </Tab.Content>
    </Tab.Container>
  );
};

export default CustomTabs;
