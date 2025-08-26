"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { NavigateButton } from "@/components/ui/NavigateButton";
import { NAVIGATION } from "@/constants";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-transparent py-4">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="card-surface">
                    <div className="flex justify-between items-center h-14 px-6">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <h1 className="text-xl font-bold text-brand-ink tracking-tight">
                                <span className="text-brand-orange">Kid</span>
                                <span className="text-brand-teal">sa</span>
                            </h1>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-6">
                            <div className="flex items-center space-x-1">
                                {NAVIGATION.links.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="text-gray-600 hover:text-brand-orange px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 hover:bg-brand-orange/5 focus-ring"
                                    >
                                        {link.name}
                                    </a>
                                ))}
                            </div>
                            
                            <NavigateButton 
                                href="/admissions"
                                variant="primary"
                                className="px-4 py-2 text-sm"
                            >
                                Book a Tour
                            </NavigateButton>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-xl text-gray-600 hover:text-brand-orange hover:bg-brand-orange/5 focus-ring transition-all duration-200"
                            >
                                <Icon name={isOpen ? "X" : "Menu"} size={24} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden mt-2">
                        <div className="card-surface">
                            <div className="px-4 py-4 space-y-2">
                                {NAVIGATION.links.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="text-gray-600 hover:text-brand-orange block px-4 py-2 text-sm font-medium rounded-xl hover:bg-brand-orange/5 transition-all duration-200 focus-ring"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </a>
                                ))}
                                <div className="pt-2 border-t border-gray-100">
                                    <NavigateButton 
                                        href="/admissions"
                                        variant="primary"
                                        className="w-full px-4 py-2 text-sm"
                                    >
                                        Book a Tour
                                    </NavigateButton>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
