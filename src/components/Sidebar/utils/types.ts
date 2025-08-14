import React from "react";

export interface SidebarProp {
  icon: React.ComponentType;
  label: string;
  route: string;
  disabled?: boolean;
}
