import React from 'react';

interface LoaderProps {
    variant?: 'spinner' | 'dots' | 'bars' | 'pulse';
    size?: 'xs' | 'small' | 'medium' | 'large';
    color?: string;
    text?: string;
    glassmorphism?: boolean;
}

const ModernLoader: React.FC<LoaderProps> = ({
    variant = 'spinner',
    size = 'medium',
    color = 'primary',
    text,
    glassmorphism = false
}) => {
    const sizeClasses = {
        xs: 'w-4 h-4',
        small: 'w-6 h-6',
        medium: 'w-10 h-10',
        large: 'w-16 h-16'
    };

    const textSizeClasses = {
        xs: 'text-xs',
        small: 'text-sm',
        medium: 'text-base',
        large: 'text-lg'
    };

    const colorVariants = {
        primary: 'border-blue-500 bg-blue-500',
        secondary: 'border-purple-500 bg-purple-500',
        success: 'border-green-500 bg-green-500',
        error: 'border-red-500 bg-red-500',
        warning: 'border-yellow-500 bg-yellow-500',
        gradient: 'border-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500'
    };

    const baseContainerClasses = `
        flex flex-col items-center justify-center gap-4
        ${glassmorphism ? 'p-6 rounded-xl backdrop-blur-lg bg-white/30 shadow-xl' : ''}
    `;

    const renderLoader = () => {
        switch (variant) {
            case 'dots':
                return (
                    <div className="flex space-x-2">
                        {[1, 2, 3].map((dot) => (
                            <div
                                key={dot}
                                className={`
                                    ${sizeClasses[size]}
                                    rounded-full
                                    ${colorVariants[color as keyof typeof colorVariants].split(' ')[1]}
                                    animate-[bounce_1s_ease-in-out_infinite]
                                    delay-${dot * 100}
                                `}
                                style={{ animationDelay: `${dot * 0.1}s` }}
                            />
                        ))}
                    </div>
                );

            case 'bars':
                return (
                    <div className="flex space-x-1">
                        {[1, 2, 3, 4].map((bar) => (
                            <div
                                key={bar}
                                className={`
                                    w-2 
                                    ${sizeClasses[size].split(' ')[1]}
                                    ${colorVariants[color as keyof typeof colorVariants].split(' ')[1]}
                                    animate-[scale_0.8s_ease-in-out_infinite]
                                    rounded-full
                                `}
                                style={{ animationDelay: `${bar * 0.1}s` }}
                            />
                        ))}
                    </div>
                );

            case 'pulse':
                return (
                    <div className={`
                        ${sizeClasses[size]}
                        relative
                    `}>
                        <div className={`
                            absolute 
                            inset-0 
                            ${colorVariants[color as keyof typeof colorVariants].split(' ')[1]}
                            rounded-full 
                            animate-[ping_1.5s_ease-in-out_infinite]
                            opacity-75
                        `}/>
                        <div className={`
                            relative 
                            ${sizeClasses[size]}
                            ${colorVariants[color as keyof typeof colorVariants].split(' ')[1]}
                            rounded-full
                        `}/>
                    </div>
                );

            default: // spinner
                return (
                    <div className={`
                        ${sizeClasses[size]}
                        border-4
                        border-gray-200/30
                        ${colorVariants[color as keyof typeof colorVariants].split(' ')[0]}
                        rounded-full
                        animate-[spin_1s_linear_infinite]
                        border-t-transparent
                        shadow-lg
                        ${color === 'gradient' ? 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500' : ''}
                    `}/>
                );
        }
    };

    return (
        <div className={baseContainerClasses}>
            {renderLoader()}
            
            {text && (
                <div className="flex flex-col items-center gap-1">
                    <p className={`
                        ${textSizeClasses[size]}
                        font-medium
                        animate-pulse
                        text-gray-700
                        dark:text-gray-300
                    `}>
                        {text}
                    </p>
                    <div className="h-0.5 w-12 bg-gradient-to-r from-transparent via-gray-500 to-transparent opacity-50"/>
                </div>
            )}
        </div>
    );
};

export default ModernLoader;