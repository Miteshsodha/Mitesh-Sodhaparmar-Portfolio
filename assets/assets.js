import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import github_light from './github-light.png';
import github_dark from './github-dark.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import vercel from './vercel.png';

export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    github_light,
    github_dark,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark,
    vercel
};

export const workData = [
    {
        title: 'Tomato',
        description: 'Food Delivery Website',
        bgImage: '/work-1.png',
        link: 'https://food-delivery-website-flame.vercel.app/'
    },
    {
        title: 'DeepSeek Clone',
        description: 'AI Search Engine',
        bgImage: '/work-2.png',
        link: 'https://deepseek-inky-sigma.vercel.app/'
    },
    {
        title: 'Spotify Clone',
        description: 'Music Platform',
        bgImage: '/work-3.png',
        link: 'https://spotify-clone-henna-mu-69.vercel.app/'
    },
    {
        title: 'Wedding Website',
        description: 'Event Management',
        bgImage: '/work-4.png',
        link: 'https://jd-wedding-roan.vercel.app/'
    },
]

export const serviceData = [
    {
        icon: assets.web_icon,
        title: 'Full Stack Web Development',
        slug: 'full-stack-web-development',
        description: 'Build responsive, full-stack web applications using React, Next.js, Node.js, Express.js, and MongoDB, focused on clean code and performance.',
        details: [
            'Responsive interfaces built with React and Next.js.',
            'Backend services and REST endpoints with Node.js and Express.js.',
            'MongoDB data models and application integrations.',
            'Maintainable, performance-conscious implementation from UI through backend.'
        ],
        link: '/services/full-stack-web-development'
    },
    {
        icon: assets.mobile_icon,
        title: 'Authentication & Security',
        slug: 'authentication-security',
        description: 'Implement secure authentication with JWT, Google OAuth, and bcrypt password hashing for safe access control and protected APIs.',
        details: [
            'JWT-based sign-in and protected API routes.',
            'Google OAuth integration for account sign-in.',
            'Password hashing with bcrypt rather than storing plain-text passwords.',
            'Access-control flows designed around application requirements.'
        ],
        link: '/services/authentication-security'
    },
    {
        icon: assets.ui_icon,
        title: 'API & Database',
        slug: 'api-database',
        description: 'Design and integrate RESTful APIs paired with modern databases like MongoDB Atlas and SQL for efficient data handling, storage, and retrieval.',
        details: [
            'REST API routes for creating, reading, updating, and deleting data.',
            'MongoDB Atlas or SQL database integration.',
            'Structured data models and validation.',
            'Reliable communication between the client, API, and database.'
        ],
        link: '/services/api-database'
    },
    {
        icon: assets.graphics_icon,
        title: 'Payment & Deployment',
        slug: 'payment-deployment',
        description: 'Integrate third-party payment processing (Stripe) and deploy applications seamlessly using platforms like Vercel, Render, GitHub Pages, and Cloudinary.',
        details: [
            'Stripe payment flow integration for supported applications.',
            'Deployment setup for platforms such as Vercel and Render.',
            'Static site publishing with GitHub Pages where appropriate.',
            'Cloudinary integration for hosted media and image workflows.'
        ],
        link: '/services/payment-deployment'
    },
]

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'Python | Java | Javascript ' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: `B.E in IT - CGPA : 8.67 \n D.E in IT - CGPA: 8.70`
   },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Tometo - Food Delivery Website'}
];

export const toolsData = [
    assets.vscode, assets.github_light, assets.mongodb, assets.vercel, assets.git
];
