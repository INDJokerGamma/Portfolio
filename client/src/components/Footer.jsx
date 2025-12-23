export default function Footer() {
    return (
        <footer className="border-t border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900">
            <div className="container mx-auto py-6 text-center px-4">
                <p className="font-inter text-sm text-slate-600 dark:text-slate-400">
                    © {new Date().getFullYear()}{" "}
                    <span className="font-medium text-slate-900 dark:text-white">
                        Piyush Dawkhare
                    </span>
                    . All rights reserved.
                </p>
            </div>
        </footer>
    );
}
