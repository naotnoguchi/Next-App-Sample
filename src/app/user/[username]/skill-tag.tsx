"use client"

import React, { useState } from "react";
import { Box, Collapse, Tag, TagLabel, Text } from "@chakra-ui/react";
import CommentIcon from "@/app/user/[username]/comment-icon";
import UserSkill from "@/types/models/userSkills";

interface SkillTagProps {
  skill: UserSkill;
  commentBgColor: string;
}

export default function SkillTag({ skill, commentBgColor }: SkillTagProps) {
  const [isCommentOpen, setIsCommentOpen] = useState(false);

  const handleClick = () => {
    if (skill.comment) {
      setIsCommentOpen(!isCommentOpen);
    }
  };

  return (
    <Box mb={isCommentOpen ? 2 : 1}>
      <Tag 
        size="md" 
        colorScheme="teal" 
        borderRadius="full"
        onClick={handleClick}
        cursor={skill.comment ? "pointer" : "default"}
      >
        <TagLabel>{skill.skillName}</TagLabel>
        {skill.comment && <CommentIcon />}
      </Tag>
      
      {skill.comment && (
        <Collapse in={isCommentOpen} animateOpacity>
          <Box 
            mt={1} 
            p={2} 
            bg={commentBgColor} 
            borderRadius="md"
            fontSize="sm"
          >
            <Text>{skill.comment}</Text>
          </Box>
        </Collapse>
      )}
    </Box>
  );
}