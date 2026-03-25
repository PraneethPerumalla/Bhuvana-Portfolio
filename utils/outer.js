import { openLink } from "./methods"

const outer = {
    title1:  `Hi, I'm`,
    title2: 'Bhuvana Gundepalli,',
    decrypTexts: [
        'A Cloud Engineer',
        'A DevOps Developer',
        'A Full Stack Developer',    
    ],
    desciption: `
An aspiring Cloud Computing engineer passionate about building scalable, reliable, and efficient cloud-based solutions. Experienced with AWS, Docker, Kubernetes, and modern web technologies. Constantly exploring cloud platforms and DevOps tools to power modern applications.
`,
    button: {
        label: 'Contact me!',
        onClick: () => openLink('mailto:bhuvanagundepalli@gmail.com?subject=Hello')
    }
}

export default outer
