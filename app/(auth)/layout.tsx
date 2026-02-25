import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
    function star(value: number, index: number, array: number[]): ReactNode {
        throw new Error("Function not implemented.");
    }

    return (
        <main className="min-h-screen text-gray-400 flex flex-col lg:flex-row">
            <section className="auth-left-section scrollbar-hide-default w-full">
                <Link href="/" className="auth-logo">
                    <Image src="/assets/icons/logo.svg" alt="Signalist logo" width={140} height={32} className='h-8 w-auto'/>
                </Link>

                <div className="pb-6 lg:pb-8 flex-1">{children}</div>
            </section>

            <section className="auth-right-section w-full">
                <div className="auth-right-container">
                    <div className="z-10 relative lg:mt-4 lg:mb-16">
                        <blockquote className="auth-blockqoute">
                            Signalist turned my watchlist into a winning list. The alerts are apot-on, and I feel more confident making moves in Market
                        </blockquote>
                        <div className="flex items-center justify-between">
                            <div>
                                <cite className="auth testimonial-author">- Ethan R.</cite>
                                <p className="max-md:text-xs text-gray-500">Retail Investor</p>
                            </div>
                            <div className="flex items-center gap-0.5">
                            {[1,2,3,4,5].map((star) => (
                                <Image src="/assets/icons/star.svg" alt="Star" key={star} width={20} height={20} className="w-5 h-5" />
                            ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 relative hidden lg:block">
                        <Image src="/assets/images/dashboard.png" alt="Dasboard Preview" width={1140} height={1100} className="/auth-dasboard-preview absolute top-0"/>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Layout;