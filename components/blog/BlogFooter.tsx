import PixelDissolve from "@/components/PixelDissolve";
import type { ReactNode } from "react";


export default function BlogFooter({ navigation } : { navigation?: ReactNode }) {
    return (
        <footer className="relative z-0 mt-auto bg-alps text-paper">
            <PixelDissolve
                cell={7}
                rows={12}
                className="pointer-events-none absolute inset-x-0 bottom-full z-0 w-full"
            />
            <div className="grid-editorial relative z-10 items-center py-2">
                <p className="col-span-full font-pixel-square text-h3 leading-none">
                    Tridib Dey
                </p>

                {navigation && (
                    <div className="col-span-full mt-2 flex justify-center lg:absolute lg:left-1/2 lg:top-1/2 lg:mt-0 lg:-translate-x-1/2 lg:-translate-y-1/2">
                        {navigation}
                    </div>
                )}
            </div>
        </footer>
    );
}
