import Placeholder from "../ui/PlaceHolder";
import { SOCIALS } from "../contact/ContactSection";

export default function Footer() {
    return (
        <footer className="bg-summit text-tundra">
            <div className="grid-editorial">
                <div className="relative col-span-full border-t border-tundra/30">
                    <div className="absolute inste-x-0 bottom-full mx-auto w-40">
                        <Placeholder label="cat siiting" className="h-20 w-full" />
                    </div>
                </div>
            </div>

            <div className="grid-editorial items-center gap-y-6 py-8">
                <p className="col-span-full font-serif text-lead lg:col-span-3"> Tridib Dey :)</p>

                <p className="col-span-full fopnt-serif text-lead italic lg:col-span-6 lg:text-center ">
                    Turning ideas into reality with sheer autism.
                </p>

                <ul className="col-span-full flex-gap-6 text-small lg:col-span-3 lg:justify-end lg:border-l  lg:border-tundra/30 lg:pl-6" >
                    <li>
                        <a href="https://github.com/Tridib-dev" className="hover:text-sun">GitHub</a>
                    </li>
                    <li>
                        <a href="https://www.linkedin.com/in/tridib-dey-3276b5405/" className="hover:text-sun">LinkedIn</a>
                    </li>
                </ul>
            </div>
        </footer>
    )
}