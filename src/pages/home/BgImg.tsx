import { Box, useColorModeValue } from "@hope-ui/solid"
import fs from "fs"

const rand = <T = any,>(n: T[]) => {
  const index = Math.floor(Math.random() * n.length)
  return index
}

const Imgs = {
  lightImg: [
    "/images/background/DesolateFrontierlight.webp",
    "/images/background/ProsperousAftermathlight.webp",
  ],
  darkImg: [
    "/images/background/DesolateFrontierdark.webp",
    "/images/background/ProsperousAftermathdark.webp",
  ],
}

export const BgImg = () => {
  const ind = rand(Imgs.darkImg)
  const OpacityNum = useColorModeValue(1, 0)
  return (
    <>
      <Box
        animation={"ease-out"}
        background={`url(${Imgs.lightImg[ind]})`}
        style={{ "background-size": "cover" }}
        transition={"opacity 0.8s"}
        opacity={OpacityNum()}
        w={"100vw"}
        h={"100vh"}
        top="0"
        left="0"
        overflow="hidden"
        zIndex="$hide"
        position={"fixed"}
      ></Box>
      <Box
        animation={"ease-out"}
        background={`url(${Imgs.darkImg[ind]})`}
        style={{ "background-size": "cover" }}
        transition={"opacity 0.8s"}
        opacity={1 - OpacityNum()}
        w={"100vw"}
        h={"100vh"}
        top="0"
        left="0"
        overflow="hidden"
        zIndex="$hide"
        position={"fixed"}
      ></Box>
    </>
  )
}
