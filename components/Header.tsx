import React from 'react';
import { Icon } from './Icon';

const LinkButton: React.FC<{ href: string; label: string; variant: 'primary' | 'ghost' | 'outline'; icon: string; size: 'lg' | 'md' }> = ({ href, label, variant, icon, size }) => {
    const baseClasses = 'flex items-center justify-center gap-3 font-semibold rounded-full transition-all duration-300 transform hover:scale-105';
    
    const sizeClasses = {
        lg: 'px-8 py-4 text-lg',
        md: 'px-6 py-3 text-base'
    };

    const variantClasses = {
        primary: 'bg-accent text-background hover:bg-yellow-400',
        ghost: 'bg-transparent text-accent hover:bg-accent/10',
        outline: 'bg-transparent text-accent border-2 border-accent hover:bg-accent/10'
    };

    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`}>
            <Icon name={icon} className="w-6 h-6" />
            <span>{label}</span>
        </a>
    );
}


export const Header: React.FC = () => {
    return (
        <header className="bg-cardBg border-2 border-accent/50 rounded-2xl shadow-2xl shadow-accent/10 p-6 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-accent mb-4">STUDIO 20/10 – FUNEDU</h1>
            <p className="text-text/80 mb-8 max-w-2xl mx-auto">THAM GIA NHÓM HỌC LÀM ẢNH AI</p>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
                <LinkButton href="https://zalo.me/0965520426" label="ZALO: 0965 520 426 — Nhắn tin ngay" variant="primary" icon="phone" size="lg" />
                <div className="flex flex-col sm:flex-row gap-4">
                    <LinkButton href="https://www.facebook.com/funedukontum" label="PAGE FACEBOOK: Funedu" variant="ghost" icon="facebook" size="md" />
                    <LinkButton href="https://zalo.me/g/xclupn921" label="NHÓM ZALO: Hỗ trợ Funedu" variant="outline" icon="users" size="md" />
                </div>
            </div>
        </header>
    );
};