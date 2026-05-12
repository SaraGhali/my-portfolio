"use client";

import MuiButton from "@mui/material/Button";
import MuiCard from "@mui/material/Card";
import MuiCardActionArea from "@mui/material/CardActionArea";
import NextLink from "next/link";
import { forwardRef } from "react";

// Wrapper: MUI Button that uses Next.js Link for navigation
export const LinkButton = forwardRef(function LinkButton(props, ref) {
  const { href, ...rest } = props;
  return <MuiButton ref={ref} component={NextLink} href={href} {...rest} />;
});

// Wrapper: MUI CardActionArea that uses Next.js Link for navigation
export const LinkCardAction = forwardRef(function LinkCardAction(props, ref) {
  const { href, ...rest } = props;
  return (
    <MuiCardActionArea ref={ref} component={NextLink} href={href} {...rest} />
  );
});
