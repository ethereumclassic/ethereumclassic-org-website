import type { InfoboxProps } from "../infobox";
import { Box, CommonRows, Group } from "./shared";

export function FaqInfobox(props: InfoboxProps) {
  return (
    <Box props={props}>
      <Group name="identity">
        <CommonRows props={props} />
      </Group>
    </Box>
  );
}

FaqInfobox.fields = [] as string[];
