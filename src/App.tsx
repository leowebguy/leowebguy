import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { GithubIcon, LinkedinIcon, StackOverflowIcon } from './components/Icons';
import { TechStack } from './components/TechStack';
import { ContactModal } from './components/ContactModal';
import rawHomeContent from './content/home.json';
import { HomeContent } from './types';
import { resolveAssetUrl } from './utils/resolveAssetUrl';

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_KEY || '';
const homeContent: HomeContent = rawHomeContent;

export default function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (homeContent.pageTitle) {
            document.title = homeContent.pageTitle;
        }

        // Open modal if URL query param contains 'contact'
        const query = new URLSearchParams(window.location.search);
        if (query && query.has('contact')) {
            setIsModalOpen(true);
        }
    }, []);

    return (
        <GoogleReCaptchaProvider reCaptchaKey={RECAPTCHA_SITE_KEY}>
            <div className="container mx-auto px-4 my-6 md:my-12 max-w-5xl">
                <div className="p-6 md:p-10 bg-slate-800/80 border border-slate-700/80 rounded-2xl shadow-2xl backdrop-blur-sm">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                        <div className="w-full lg:w-4/12 order-1 lg:order-2 flex justify-center md:justify-end">
                            <img
                                src={resolveAssetUrl(homeContent.profileImage.src)}
                                alt={homeContent.profileImage.alt}
                                className="aspect-square shadow-lg border-2 border-slate-700 w-full h-full md:w-80 md:h-80 object-cover"
                            />
                        </div>
                        <div className="w-full lg:w-8/12 order-2 lg:order-1">
                            <h3 className="text-xl md:text-2xl font-medium leading-relaxed text-slate-100 mb-3">
                                {homeContent.headline}
                            </h3>

                            <div className="my-6 border-t border-slate-700/60 w-full"></div>

                            <TechStack technologies={homeContent.technologies}/>

                            <div className="my-6 border-t border-slate-700/60 w-full"></div>

                            <div className="flex flex-row items-center gap-3">
                                <a
                                    href={homeContent.socialLinks.githubUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white hover:border-slate-500 transition-colors"
                                >
                                    <GithubIcon className="w-5 h-5"/>
                                </a>
                                <a
                                    href={homeContent.socialLinks.linkedinUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white hover:border-slate-500 transition-colors"
                                >
                                    <LinkedinIcon className="w-5 h-5"/>
                                </a>
                                <a
                                    href={homeContent.socialLinks.stackoverflowUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white hover:border-slate-500 transition-colors"
                                >
                                    <StackOverflowIcon className="w-5 h-5"/>
                                </a>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(true)}
                                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors shadow-md"
                                >
                                    <Mail className="w-5 h-5"/>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}/>
        </GoogleReCaptchaProvider>
    );
}
