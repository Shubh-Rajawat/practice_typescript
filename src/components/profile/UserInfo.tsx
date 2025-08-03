import { Avatar, Badge, Stack, Tag, TagGroup, Text } from "rsuite";
import userImagePlaceholder from "@/assets/userPhotoPlaceholder.png";
import React, { useContext } from "react";
import { LanguageContext } from "@/context/LanguageContext";

export const UserInfo = ({
  photo,
  name,
  rightButtonsContent,
  center,
}: {
  photo?: any;
  name: string;
  rightButtonsContent?: React.ReactNode;
  center?: string;
}) => {
  const { translation } = useContext(LanguageContext);
  return (
    <>
      <Stack wrap spacing={8}>
        <Stack.Item>
          <Avatar src={photo || userImagePlaceholder} circle size="sm" />
        </Stack.Item>
        <Stack.Item>
          <Text className="textBold">{name}</Text>
          <Stack>
            <Stack.Item>
              <Text>{center}</Text>
            </Stack.Item>
            <Stack.Item>
              <TagGroup>
                <Tag>
                  <Text>{translation.active}</Text>
                </Tag>
              </TagGroup>
            </Stack.Item>
          </Stack>
        </Stack.Item>
        <Stack.Item>{rightButtonsContent}</Stack.Item>
      </Stack>
    </>
  );
};
