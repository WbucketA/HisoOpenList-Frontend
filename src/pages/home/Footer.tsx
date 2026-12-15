import { Anchor, HStack, VStack } from "@hope-ui/solid"
import { Link } from "@solidjs/router"
import { AnchorWithBase } from "~/components"
import { useT } from "~/hooks"
import { me } from "~/store"
import { UserMethods } from "~/types"

export const Footer = () => {
  const t = useT()
  return (
    <VStack class="footer" w="$full" py="$4">
      <HStack spacing="$1">
        <AnchorWithBase
          as={UserMethods.is_guest(me()) ? "p" : Link}
          href={UserMethods.is_guest(me()) ? "" : "/@manage"}
        >
          {t(UserMethods.is_guest(me()) ? "" : "home.footer.manage")}
        </AnchorWithBase>
      </HStack>
    </VStack>
  )
} //去掉了footer
