"use client"

import projects from "@/app/project.module.css";
import style from "@/app/style.module.css"
import { scale } from "motion";
import { nav } from "motion/react-client";

import { Winky_Rough } from "next/font/google";
import { useState } from "react";

type props = {
  setVisibleProjectType : React.Dispatch<React.SetStateAction<string>>,
  visibleProjectType : string

}

const winkyRough = Winky_Rough({weight:'400'})
let navElements = {
  fullStack:'full-stack',
  mobileApps:'Mobile Apps',
  gameDev:'Game Dev'
}

export default function Projects() {

  const [visibleProjectType, setVisibleProjectType] = useState('none')
  console.log(visibleProjectType)
  return(
    <div className={`${style.section} ${style.projects}`} >
      <h1 className={`${style.sectionHeading} ${winkyRough.className}`}> Projects </h1>
      <ProjectsNavBar setVisibleProjectType={setVisibleProjectType} visibleProjectType={visibleProjectType}></ProjectsNavBar>
      {
        visibleProjectType == navElements.fullStack ? <FullStack></FullStack>:
        visibleProjectType == navElements.mobileApps ? <MobileApplications></MobileApplications>:
        visibleProjectType == navElements.gameDev ? <GameDev></GameDev>:''
      }
    </div>
  )
}

function ProjectsNavBar(props:props){

  let transitionScale = 1.1
  let normalScale = 1
  let highLightColor = 'rgb(62, 180, 194)'
  let normalColor = 'white'

  return(
    <div className={projects.NavBar}>
      <p
        onClick={()=>{props.setVisibleProjectType(navElements.fullStack)}}
        style={{
          color:
            props.visibleProjectType == navElements.fullStack?
              highLightColor:'',
          border:
            props.visibleProjectType == navElements.fullStack?
              `1px solid ${highLightColor}`:'',
          transform:
            props.visibleProjectType == navElements.fullStack?
              `scale(${transitionScale})`:`scale(${normalScale})`
        }}
      >
        Full-Stack
      </p>
      <p
        onClick={()=>{props.setVisibleProjectType(navElements.mobileApps)}}
        style={{
          color:
            props.visibleProjectType == navElements.mobileApps?
              highLightColor:'',
          border:
            props.visibleProjectType == navElements.mobileApps?
              `1px solid ${highLightColor}`:'',
          transform:
            props.visibleProjectType == navElements.mobileApps?
              `scale(${transitionScale})`:`scale(${normalScale})`
        }}
      >
        Mobile Apps</p>
      <p
        onClick={()=>{props.setVisibleProjectType(navElements.gameDev)}}
        style={{
          color:
            props.visibleProjectType == navElements.gameDev?
              highLightColor:'',
          border:
            props.visibleProjectType == navElements.gameDev?
              `1px solid ${highLightColor}`:'',
          transform:
            props.visibleProjectType == navElements.gameDev?
              `scale(${transitionScale})`:`scale(${normalScale})`
        }}
      >
        Game Dev</p>
    </div>
  )
}
function FullStack(){
  return(
      <div>

        {/* Project 1 */}
        <div className={style.fadeIn}>
          <div className={`${style.projectHeading} ${style.sectionSubHeading} ${winkyRough.className}`}>
            <p> Academic Research Publishing Website </p>  
          </div> 
          <ol>
              <li>• Developed a full-stack, cross-platform research hosting application for researchers using React Native and Supabase.</li>
              <li>• Implemented REST APIs for data retrieval and management.</li>
              <li>• Integrated AI-powered PDF summarization and text-to-speech features using Python libraries.</li>
              <li>• Optimized navigation, performance, and UI rendering across devices, making the application better and easier to use.</li>
          </ol>
        </div>
        {/**Project 2 */}
        <div className={style.fadeIn}>
          <div className={`${style.projectHeading} ${style.sectionSubHeading} ${winkyRough.className}`}>
            <p>E-Commerce Website</p>
          </div>
          <p>Tech Stack: HTML, CSS, JavaScript, MySQL</p>
          <ol>
            <li>• Built a full-stack e-commerce website using JavaScript, HTML, and MySQL.</li>
            <li>• Implemented REST APIs for retrieving product listings and checkout information.</li>
            <li>• Designed application wireframes and responsive user interfaces to improve usability across desktop and mobile devices.</li>
          </ol>
        </div>
      </div>
  )
}

function MobileApplications() {
  return(
    <div>
      <div className={style.fadeIn}>
        {/*Project 1*/}
        <div className={`${style.projectHeading} ${style.sectionSubHeading} ${winkyRough.className}`}>
          <p>Vocabulo App </p>
        </div>
        <p>Tech Stack: JavaScript, React Native, Supabase</p>
        <ol>
          <li>• Built a vocabulary app for improving language skills through gamification using React Native and Supabase.</li>
          <li>• Implemented user progress tracking and cloud-synced data management using Supabase.</li>
          <li>• Debugged and optimized rendering, navigation, and responsiveness across devices.</li>
        </ol>
      </div>
    </div>
  )
}

function GameDev(){
  return(
    <div className={style.fadeIn}>
      {/*Project 2*/}
      <div className={`${style.projectHeading} ${style.sectionSubHeading} ${winkyRough.className}`}>
        <p>Horror Visual Novel, Vault GameJam</p>
      </div>
      <p>Tech Stack : Godot, GDScript</p>
      <ol>
        <li>• Built a web‑based visual novel using Godot and GDScript</li>
        <li>• Implemented dialogue system, branching choices, UI, and scene transitions</li>
        <li>• Coordinated remotely with international contributors to align story and gameplay</li>
      </ol>
      {/*Project 2*/}
      <div className={`${style.projectHeading} ${style.sectionSubHeading} ${winkyRough.className}`}>
        <p>Accessible Voice-Controlled Game</p>
      </div>
      <p>Tech Stack: C#, Unity, Python</p>
      <ol>
        <li>• Developed a Unity-based game designed to improve accessibility for users with physical disabilities.</li>
        <li>• Implemented voice-controlled player movement using C# and Python libraries.</li>
        <li>• Designed gameplay interactions that reduce reliance on traditional keyboard and mouse inputs.</li>
        <li>• Tested and optimized input responsiveness to improve accessibility and user experience.</li>
      </ol>
    </div>
  )
}