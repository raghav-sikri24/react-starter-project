import { Flex } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CustomText from "../Text/CustomText";
import { getSidebarItems } from "./utils/getSidebarItems";
import { SidebarProp } from "./utils/types";

const MotionFlex = motion(Flex);

export const SIDEBAR_WIDTHS = {
  open: "250px",
  closed: "100px",
};

const SIDEBAR_STATE_KEY = "sidebar_state";

interface SidebarItemProps extends SidebarProp {
  isClosed: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  icon,
  label,
  route,
  isClosed,
  disabled = false,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = location.pathname.split("/")[1] === route;

  const IconComponent = icon as React.ComponentType<{ fontSize?: string }>;

  const handleClick = () => {
    if (!disabled) {
      navigate(`/${route}`);
    }
  };

  const sidebarItemContent = (
    <MotionFlex
      onClick={handleClick}
      w={isClosed ? "48px" : "inherit"}
      p={isClosed ? "10px" : "10px 16px"}
      justifyContent={isClosed ? "center" : "flex-start"}
      alignItems="center"
      gap="12px"
      h="48px"
      borderRadius="14px"
      cursor={disabled ? "not-allowed" : "pointer"}
      position="relative"
      role="button"
      tabIndex={0}
      aria-label={label}
      bg={isActive ? "secondary.500" : "transparent"}
      color={disabled ? "grey.400" : isActive ? "primary.500" : "grey.500"}
      border={"none"}
      borderColor={"transparent"}
      opacity={disabled ? 0.6 : 1}
      _hover={{
        bg: disabled
          ? "transparent"
          : isActive
            ? "secondary.500"
            : "secondary.50",
        color: disabled ? "grey.400" : isActive ? "primary.500" : "grey.500",
        transform: disabled ? "none" : "translateY(-0.5px)",
        boxShadow: disabled ? "none" : `0 2px 8px grey.200`,
      }}
      _focus={{
        outline: "none",
        boxShadow: disabled ? "none" : `0 0 0 2px primary.500`,
        bg: disabled
          ? "transparent"
          : isActive
            ? "secondary.500"
            : "secondary.50",
      }}
      _active={{
        transform: disabled ? "none" : "translateY(0)",
        boxShadow: disabled ? "none" : `0 1px 4px grey.300`,
        bg: disabled
          ? "transparent"
          : isActive
            ? "secondary.500"
            : "secondary.100",
      }}
      initial={false}
      animate={{
        width: isClosed ? "44px" : "inherit",
        paddingLeft: isClosed ? "10px" : "16px",
        paddingRight: isClosed ? "10px" : "16px",
      }}
      transition={{
        duration: 0.2,
        ease: [0.4, 0.0, 0.2, 1],
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <Flex className="min-w-[24px] justify-center items-center min-h-[24px] w-[24px] h-[24px]">
        <IconComponent fontSize="20px" />
      </Flex>

      <AnimatePresence mode="wait">
        {!isClosed && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{
              duration: 0.15,
              ease: [0.4, 0.0, 0.2, 1],
            }}
            style={{ overflow: "hidden" }}
          >
            <CustomText
              stylearr={[14, 18, 600]}
              color="inherit"
              whiteSpace="nowrap"
            >
              {label}
            </CustomText>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionFlex>
  );

  return sidebarItemContent;
};

const SidebarToggle: React.FC<{
  isClosed: boolean;
  onToggle: () => void;
}> = ({ isClosed, onToggle }) => {
  return (
    <MotionFlex
      onClick={onToggle}
      w="36px"
      h="36px"
      minW="36px"
      minH="36px"
      justifyContent="center"
      alignItems="center"
      bg="black.50"
      borderRadius="12px"
      boxShadow="0 2px 6px rgba(0, 0, 0, 0.05)"
      cursor="pointer"
      role="button"
      tabIndex={0}
      aria-label={isClosed ? "Expand sidebar" : "Collapse sidebar"}
      _hover={{
        bg: "grey.100",
        transform: "translateY(-0.5px)",
        boxShadow: `0 2px 8px grey.200`,
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
    >
      <div>icon</div>
    </MotionFlex>
  );
};

const SidebarLogo: React.FC<{ isClosed: boolean }> = ({ isClosed }) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/}`);
  };
  return (
    <MotionFlex
      className="flex-grow h-full cursor-pointer"
      minW="18px"
      justifyContent="flex-start"
      alignItems="center"
      animate={{
        justifyContent: isClosed ? "center" : "flex-start",
      }}
      transition={{
        duration: 0.2,
        ease: [0.4, 0.0, 0.2, 1],
      }}
      onClick={handleClick}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={isClosed ? "collapsed" : "full"}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{
            duration: 0.15,
            ease: [0.4, 0.0, 0.2, 1],
          }}
        ></motion.div>
      </AnimatePresence>
    </MotionFlex>
  );
};

const SidebarFooter: React.FC<{ isClosed: boolean }> = ({ isClosed }) => {
  return (
    <MotionFlex
      className="h-[60px] min-h-[60px] mx-auto mb-4 flex flex-row gap-2 items-center justify-center"
      animate={{
        flexDirection: isClosed ? "column" : "row",
        gap: isClosed ? "4px" : "8px",
      }}
      transition={{
        duration: 0.2,
        ease: [0.4, 0.0, 0.2, 1],
      }}
    >
      <AnimatePresence>
        {!isClosed && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{
              duration: 0.15,
              ease: [0.4, 0.0, 0.2, 1],
            }}
            style={{ overflow: "hidden" }}
          >
            <CustomText stylearr={[12, 18, 500]} color="grey.500">
              Powered By
            </CustomText>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionFlex>
  );
};

export default function Sidebar() {
  const [isClosed, setIsClosed] = useState(() => {
    const saved = localStorage.getItem(SIDEBAR_STATE_KEY);
    return saved ? JSON.parse(saved) : false;
  });

  const toggleSidebar = () => {
    setIsClosed((prev: boolean) => {
      const newState = !prev;
      localStorage.setItem(SIDEBAR_STATE_KEY, JSON.stringify(newState));
      return newState;
    });
  };

  return (
    <MotionFlex
      direction="column"
      h="100%"
      bg="secondary.100"
      overflow="hidden"
      userSelect="none"
      position="relative"
      boxShadow={`0 0 20px grey.200`}
      initial={{ opacity: 0, x: -4 }}
      animate={{
        opacity: 1,
        x: 0,
        width: isClosed ? SIDEBAR_WIDTHS.closed : SIDEBAR_WIDTHS.open,
        minWidth: isClosed ? SIDEBAR_WIDTHS.closed : SIDEBAR_WIDTHS.open,
      }}
      transition={{
        duration: 0.25,
        ease: [0.4, 0.0, 0.2, 1],
      }}
    >
      <Flex className="h-[80px] min-h-[80px] border-b-[1px] border-grey-50 p-6 gap-3 items-center">
        <SidebarLogo isClosed={isClosed} />
        <SidebarToggle isClosed={isClosed} onToggle={toggleSidebar} />
      </Flex>

      <MotionFlex
        className="overflow-y-auto flex-grow p-4 transition-all flex-col gap-1"
        alignItems={isClosed ? "center" : "stretch"}
        animate={{
          padding: isClosed ? "16px 8px" : "16px",
          alignItems: isClosed ? "center" : "stretch",
        }}
        transition={{
          duration: 0.2,
          ease: [0.4, 0.0, 0.2, 1],
        }}
      >
        {getSidebarItems().map((item, index) => (
          <motion.div
            key={`${item.route}-${index}`}
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.15,
              delay: index * 0.02,
              ease: [0.4, 0.0, 0.2, 1],
            }}
          >
            <SidebarItem {...item} isClosed={isClosed} />
          </motion.div>
        ))}
      </MotionFlex>

      <SidebarFooter isClosed={isClosed} />
    </MotionFlex>
  );
}
