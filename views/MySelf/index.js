import React from 'react'
import PropTypes from 'prop-types'
import HoverImage from '../../components/HoverImage'
import ViewsTitle from '../../components/ViewsTitle'
import Helm from '../../components/SVGs/Helm'
import { useParallax } from 'react-scroll-parallax'

const Paragraph = ({ text }) => (
    <div data-aos="zoom-in-left" className='ai-myself-paragraph'>
        {text}
    </div>
)

const List = ({ items, heading }) => (
    <div className='col-12 col-md-3 mb-4 mb-md-0 mt-3 mt-md-0'>
        {heading && <h5 className='ai-myself-list-heading' data-aos="zoom-in-left">{heading}</h5>}
        {(items || []).map(item => (
            <div data-aos="zoom-in-left" className='ai-myself-skill' key={item}>
                {item}
            </div>
        ))}
    </div>
)

const ListParent = ({ list1, list2, list3, list4 }) => (
    <div className='ai-myself-list-parent row mt-4'>
        <List items={list1} heading="Languages" />
        <List items={list2} heading="Cloud Computing Development" />
        <List items={list3} heading="DevOps & Tools" />
        <List items={list4} heading="Soft Skills" />
    </div>
)

const MySelf = ({ data: {
    heading,
    paragraphs,
    techList1,
    techList2,
    techList3,
    softSkills,
    image,
    cvLink,
    cvBtnLabel,
} }) => {
    const { ref } = useParallax({
        speed: -20,
        easing: [1, 1.5, 0.5, 2],
        rotate: [0, (360 * 1)],
    });
    return (
        <div className='ai-myself'>
            <div
                ref={ref}
                className='ai-myself-settings-icon'>
                <Helm />
            </div>
            <div className='container'>
                <div
                    data-aos="fade-down-left"
                    className='ai-myself-container'>
                    <ViewsTitle
                        text={heading}
                    />
                    <div className='row justify-content-center'>
                        <div className='col-12 col-md-8'>
                            <div className=''>
                                {(paragraphs || []).map((text, i) => (
                                    <Paragraph
                                        key={i}
                                        text={text}
                                    />
                                ))}
                                <ListParent
                                    list1={techList1}
                                    list2={techList2}
                                    list3={techList3}
                                    list4={softSkills}
                                />
                                {cvLink && cvBtnLabel && (
                                    <div className="mt-5" data-aos="fade-up">
                                        <a 
                                            href={cvLink} 
                                            download="Bhuvana_Gundepalli_CV.pdf" 
                                            className="ai-button-md text-decoration-none d-inline-block"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {cvBtnLabel}
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className='col-12 col-md-4 mt-5 mt-md-0'>
                            <div
                                data-aos="zoom-in-right"
                                className='ai-myself-profile-wrapper d-flex justify-content-center'>
                                <HoverImage
                                    showFilter
                                    showBorder
                                    imageClassName='ai-myself-profile'
                                    parentClassName='ai-myself-profile-parent'
                                    src={image}
                                // layout="fill"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

MySelf.propTypes = {}

export default MySelf