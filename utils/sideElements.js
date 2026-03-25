import { openLink } from "./methods"

const handleIconClick = (icon) => {
    const links = {
        'github': 'https://github.com/Bhuvana6303',
        'twitter': '',
        'linkedin': 'https://www.linkedin.com/in/bhuvanagundepalli/',
    }
    openLink(links[icon])
}

const sideElements = {
    emailButton: {
        label: 'bhuvanagundepalli@gmail.com',
        onClick: () => openLink('mailto:bhuvanagundepalli@gmail.com?subject=Hello')
    },
    handleIconClick,
}

export default sideElements