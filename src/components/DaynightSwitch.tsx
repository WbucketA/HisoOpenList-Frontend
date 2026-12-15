import {
  Icon,
  IconButton,
  Menu,
  useColorMode,
  useColorModeValue,
} from "@hope-ui/solid"
import { changeColor } from "seemly"
import { getMainColor } from "~/store"
import { SwitchColorMode } from "~/components/SwitchColorMode"
import { FiSun as Sun } from "solid-icons/fi"
import { FiMoon as Moon } from "solid-icons/fi"
export const DayNight = () => {
  const icon = useColorModeValue(
    {
      size: "$7",
      component: Moon,
      p: "$0_5",
    },
    {
      size: "$7",
      component: Sun,
      p: "$0_5",
    },
  )
  return (
    <Menu>
      <Icon
        h="full"
        as={icon().component}
        _active={{ scale: 0.7 }}
        color={getMainColor()}
        style={{ transition: "scale 0.2s" }}
        aria-label="switch layout"
        cursor="pointer"
        boxSize={icon().size}
        p={icon().p}
        onClick={useColorMode().toggleColorMode}
      ></Icon>
    </Menu>
  )
}
