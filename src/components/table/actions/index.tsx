import React, { useRef, useCallback } from "react";
import {
  Table as LibTable,
  Popover,
  Dropdown,
  Whisper,
  IconButton,
} from "rsuite";
import Icon from "@/components/icon";
import { ActionType } from "@/types/Table";

const { Cell } = LibTable;

type PlacementType = "top" | "bottom" | "left" | "right" | "topStart" | "topEnd" | "bottomStart" | "bottomEnd" | "leftStart" | "leftEnd" | "rightStart" | "rightEnd";

interface PropsType {
  actions: ActionType[];
  status?: string;
  rowData?: Record<string, unknown>;
}

export const ActionCell: React.FC<PropsType> = ({
  rowData,
  actions,
  status,
  ...props
}) => {
  const triggerRef = useRef<HTMLElement>(null); 
  const getOptimalPlacement = useCallback((): PlacementType => {
    if (!triggerRef.current) return "bottom";
    
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const spaceBelow = viewportHeight - triggerRect.bottom;
    const spaceAbove = triggerRect.top;
    
    // If there's more space above and we're in the bottom half of the viewport, open upward
    if (spaceAbove > spaceBelow && triggerRect.top > viewportHeight / 2) {
      return "top";
    }
    
    return "bottom";
  }, []);

  const renderMenu = (
    {
      onClose,
      left,
      top,
      className,
    }: { onClose?: () => void; left?: number; top?: number; className?: string },
    ref: React.Ref<HTMLDivElement>,
    rowData: Record<string, unknown>
  ) => {
    const handleSelect = (eventKey: string | undefined) => {
      if (onClose) onClose();
      const action = actions.find((action) => action.name === eventKey);
      if (action && action.onClick) {
        action.onClick(rowData);
      }
    };

    return (
      <Popover ref={ref} className={className} full>
        <Dropdown.Menu onSelect={handleSelect}>
          {actions.map((action, i) => {
            if (
              !status ||
              (status &&
                action?.availabilityWhen &&
                action?.availabilityWhen?.includes(status))
            ) {
              return (
                <Dropdown.Item
                  eventKey={action.name}
                  style={{ left, top }}
                  key={i}
                  data-testid={action.testid}
                >
                  <div className="d-flex gap-2 align-items-center">
                    {action.icon && <Icon name={action.icon} />}
                    <span>{action.name}</span>
                  </div>
                </Dropdown.Item>
              );
            }
            return null;
          })}
        </Dropdown.Menu>
      </Popover>
    );
  };

  return (
    <Cell {...props} className="link-group" style={{ padding: 6 }}>
      <Whisper
        placement={getOptimalPlacement()}
        trigger="click"
        speaker={(speakerProps, ref) => renderMenu(speakerProps, ref, rowData!)}
      >
        <IconButton 
          ref={triggerRef}
          appearance="subtle" 
          icon={<Icon name="more_horiz" />} 
        />
      </Whisper>
    </Cell>
  );
};
