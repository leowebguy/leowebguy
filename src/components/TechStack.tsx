import React from 'react';
import { Technology } from '../types';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface TechStackProps {
    technologies: Technology[];
}

export const TechStack: React.FC<TechStackProps> = ({ technologies }) => {
    return (
        <div className="flex flex-wrap items-center gap-2">
            {technologies.map((tech, index) => {
                if (tech.isDivider) {
                    return <div key={`${tech.name}-${index}`} className="hidden md:block w-full h-0 my-0"></div>;
                }
                if (!tech.icon) {
                    return null;
                }
                const iconPath = tech.icon.includes('/') ? tech.icon : `/svg/${tech.icon}`;
                return (
                    <img
                        key={`${tech.name}-${index}`}
                        alt={tech.name}
                        src={resolveAssetUrl(iconPath)}
                        className="svg transition-transform hover:scale-110"
                        title={tech.name}
                    />
                );
            })}
        </div>
    );
};
