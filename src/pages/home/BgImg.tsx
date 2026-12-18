import { Box, useColorModeValue } from "@hope-ui/solid"
import img1 from "/images/background/DesolateFrontierlight.webp"
import img2 from "/images/background/ProsperousAftermathlight.webp"
import dimg2 from "/images/background/ProsperousAftermathdark.webp"
import dimg1 from "/images/background/DesolateFrontierdark.webp"
export const BgImg = () => {
  const rand = <T = any,>(...a: T[]) => {
    const index = Math.floor(Math.random() * a.length)
    return a[index == a.length ? index - 1 : index]
  }
  const Getimg = useColorModeValue(rand(img1, img2), rand(dimg1, dimg2))

  return (
    <Box
      animation={"ease-out"}
      background={`url(${Getimg()})`}
      style={{ "background-size": "cover" }}
      w={"100vw"}
      h={"100vh"}
      top="0"
      left="0"
      overflow="hidden"
      zIndex="$hide"
      position={"fixed"}
    ></Box>
  )
}
