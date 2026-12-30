import ActionCard from "../components/ActionCard";
import DuckPractice from "../assets/duckki-practice.svg";
import DuckReview from "../assets/duckki-review.svg";
import JlptProgress from "../components/JlptProgress";
import RecentPractice from "../components/RecentPractice";

const Dashboard = () => {
        return (
                    <>
                {/* greeting row */}
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                {/* left */}
                    <h1 className="text-2xl font-bold sm:text-3xl">Good evening, Duckki</h1>
                {/* Right */}
                    <span className="text-sm text-zinc-400">Tuesday, December 29</span>
                </div>
                {/* outer */}
                {/* Outer 3-column grid (2/3 left main + 1/3 right sidebar) */}
                        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {/* LEFT (2 of 3 columns): holds the 2 cards side by side */}
                        <div className="space-y-6 lg:col-span-2">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <ActionCard
                                title="18 cards due"
                                subtitle="12 vocabulary · 6 grammar"
                                buttonText="Start review →"
                                bgClass="bg-[#a78bfa]"
                                image={DuckReview}
                                imageAlt="Duck Reading a Book"
                            />
                            <ActionCard
                                title="Practice"
                                subtitle="JLPT and pitch accent"
                                buttonText="Start practice →"
                                bgClass="bg-[#e9d5ff]"
                                image={DuckPractice}
                                imageAlt="Duck listening muzic"
                            />
                            </div>
                            <RecentPractice/>
                        </div>
                        {/* RIGHT (1 of 3 columns): empty sidebar reserved for next widgets */}
                            <aside className="space-y-6">
                                <JlptProgress/>
                            </aside>
                        </div>
            </>
        )
}

export default Dashboard;