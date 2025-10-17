import React, { useEffect } from "react";


import DeutschText from "../lang/vedanshu/deutsch.json";




function MyResume() {

    const { summary, contacts, experience, skills, education, certification, sprache, important } = DeutschText


    // useEffect( () => {
    //     console.log("DeutschText", DeutschText);
    // }, [])


    return (
        <>
            <h1>Hi there</h1>
        </>
    )
}

export default MyResume;