import React from "react";
import {Story} from "./Story";
import "./storyReel.css";
export const StoryReel = () => {
    return (
        <div className="storyReel">
        <Story
        image={"story1.jpg"}
        ProfileSrc=""
        userName={'User One'}
        title="User Two" />
         <Story
        image ={"story2.jpg"}
        ProfileSrc=""
        userName={'User Three'}
        title="User Four" />
         <Story
        image ={"story3.jpg"}
        ProfileSrc=""
        userName={'User Five'}
        title="User Six" />
         <Story
        image ={"story4.jpg"}
        ProfileSrc=""
        title="User Seven" />
         <Story
        image ={"story5.jpg"}
        ProfileSrc=""
        userName={'User Eight'}
        title="User Nine" />
        </div>
    )
} 
