// src/modules/profile/components/tabs/ProfileTabs.tsx

"use client";

import {
  Tabs,
  Tab,
  Paper,
} from "@mui/material";

import type {
  ProfileTabItem,
  ProfileTabKey,
} from "../../config/profileTabs.config";

type Props = {
  tabs: ProfileTabItem[];
  activeTab: ProfileTabKey;
  onChange: (tab: ProfileTabKey) => void;
  t: (key: string) => string;
};

export default function ProfileTabs({
  tabs,
  activeTab,
  onChange,
  t,
}: Props) {
  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Tabs
        value={activeTab}
        onChange={(_, value) =>
          onChange(value)
        }
        variant="scrollable"
        scrollButtons="auto"
      >
        {tabs.map((tab) => {
          const translated =
            t(tab.labelKey);

          return (
            <Tab
              key={tab.key}
              value={tab.key}
              label={
                translated ===
                `[${tab.labelKey}]`
                  ? tab.fallbackLabel
                  : translated
              }
            />
          );
        })}
      </Tabs>
    </Paper>
  );
}