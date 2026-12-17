import PixelDissolve from "@/components/PixelDissolve";

export default function BlogFooter() {
    return (
        <footer className="relative z-0 mt-auto bg-alps text-paper">
            <PixelDissolve
                cell={7}
                rows={44}
                className="pointer-events-none absolute inset-x-0 bottom-full z-0 w-full"
            />
            <div className="grid-editorial relative z-10 items-end gap-y-1 py-4">
                <p className="col-span-full font-pixel-square text-h3 leading-none lg:col-span-8">
                    Tridib Dey
                </p>
            </div>
        </footer>
    );
}
