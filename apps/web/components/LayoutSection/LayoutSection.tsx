"use client";
import { Title } from "../../shared/components";
import { Stack } from "@mui/material";
import { LayoutFormWrapper } from "./LayoutFormWrapper";

const LayoutSection = () => (
  <Stack>
    <Title main="Layout" mainProps={{ variant: "h5", component: "h1" }} />
    <LayoutFormWrapper />
  </Stack>
);

export { LayoutSection };
