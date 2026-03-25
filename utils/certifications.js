import { openLink } from "./methods"

const certifications = {
    heading:  `Certifications`,
    list: [
        {
            size: 1,
            title: 'Certified in AWS Cloud Architecting',
            platform: 'AWS Academy',
            link: 'https://drive.google.com/file/d/1zZbeJUUv4Gx3ETwI6qDhAtm3L3zkk6uP/view?usp=sharing',
            date: "Issued Jan' 26",
            aos: 'zoom-out-right'
        },
        {
            size: 1,
            title: 'Privacy and Security in Online Social Media',
            platform: 'NPTEL',
            link: 'https://drive.google.com/file/d/1jvSkvJLWRQhHXiCev-tEKqBBXiepcc21/view?usp=sharing',
            date: "Issued Oct' 25",
            aos: 'zoom-out-left'
        },
        {
            size: 1,
            title: 'Introduction to Docker and Kubernetes',
            platform: 'ThingQbator',
            link: 'https://drive.google.com/file/d/163ZU27WAm1l9drGHGGk23thPwaCxPDY7/view?usp=sharing',
            date: "Issued Oct' 25",
            aos: 'zoom-out-right'
        },
        {
            size: 1,
            title: 'Fundamentals of Network Communication',
            platform: 'Coursera',
            link: 'https://drive.google.com/file/d/1C0LgFKTmTXd1lYmi8-w6xLBu7DgVQhN7/view?usp=sharing',
            date: "Issued Oct' 24",
            aos: 'zoom-out-left'
        },
    ],
    handleIconClick: openLink
}

export default certifications