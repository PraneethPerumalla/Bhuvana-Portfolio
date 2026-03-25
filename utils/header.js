import { openLink, scrollTo } from "./methods";


const header = {
    menus: [
        { title: 'Home', id: 'home' },
        { title: 'My Self', id: 'my-self' },
        { title: 'Training', id: 'experience' },
        { title: 'My Work', id: 'my-work' },
        { title: 'Achievements', id: 'achievements' },
        { title: 'Certifications', id: 'certifications' },
        { title: 'Education', id: 'education' },
        // { title: 'Contribution', id: 'contributions' },
        { title: 'Contact', id: 'contact' },
    ],
    rightBtn: {
        label: 'Curriculum Vitae | CV',
        onClick: () => openLink('assets/cv.pdf')
    },
    logo: {
        src: '/assets/profile_photo.jpg',
        alt: 'Bhuvana6303'
    },
    handleIconClick: () => scrollTo('home'),
    handleItemSelect: (menu) => scrollTo(menu.id),
}

export default header