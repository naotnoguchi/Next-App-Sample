"use client"

import React from "react";
import { TagRightIcon } from "@chakra-ui/react";
import { FaCommentDots } from "react-icons/fa";

export default function CommentIcon() {
  return (
    <TagRightIcon
      as={FaCommentDots}
      boxSize="12px"
      ml={1}
    />
  );
}
