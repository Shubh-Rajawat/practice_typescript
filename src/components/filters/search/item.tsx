import { Avatar, List, Stack, Text } from "rsuite";
import { UISearchItemType } from "@/types/SearchItem";
import useScreenSize from "@/hooks/useScreenSize";

const SearchItem: React.FC<UISearchItemType> = ({
  title,
  description,
  showUserPhoto,
  index,
  rightContent,
  onItemClicked,
}) => {
  const { isPhone, isTablet } = useScreenSize();
  return (
    <List.Item key={index} index={index + 1} onClick={onItemClicked} size="sm">
      <Stack wrap spacing={16}>
        {showUserPhoto && (
          <Stack.Item>
            <Avatar circle style={{ background: "var(--rs-gray-50" }}>
              <Text
                className="textBold"
                style={{
                  color: "var(--rs-gray-800)",
                  fontSize: 12,
                }}
              >
                {title.charAt(0).toUpperCase() +
                  "" +
                  title.charAt(1).toUpperCase()}
              </Text>
            </Avatar>
          </Stack.Item>
        )}
        <Stack.Item grow={1}>
          <div className="searchResultItem">
            <Text className="textBold" style={{ marginBottom: "0.5rem" }}>
              {title}
            </Text>

            <Text muted>{description}</Text>
          </div>
        </Stack.Item>

        {rightContent && (!isPhone || !isTablet) && (
          <Stack.Item>
            <div>{rightContent}</div>
          </Stack.Item>
        )}
      </Stack>
    </List.Item>
  );
};

export default SearchItem;
