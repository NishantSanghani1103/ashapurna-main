import React, { useEffect } from 'react'
import ProjectBanner from './ProjectComponents/ProjectBanner'
import ProjectItems from './ProjectComponents/ProjectItems'

export default function Project() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])
    return (
        <>
            <ProjectBanner />
            <ProjectItems/>
        </>
    )
}
