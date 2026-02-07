// filepath: src/components/CourseCard.tsx

interface CourseProps {
    title: string;
    description: string;
    flag: string;
    status: string;
}

export default function CourseCard({ title, description, flag, status }: CourseProps) {
    return (
        <div className="bg-card border border-border overflow-hidden rounded-2xl hover:shadow-lg transition-shadow">
            <div className="h-40 bg-primary/10 flex items-center justify-center text-5xl">
                {flag}
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{description}</p>
                <div className="flex justify-between items-center">
                    <span className="text-primary font-bold">{status}</span>
                    <button className="text-sm border border-primary text-primary px-4 py-1 rounded-lg hover:bg-primary hover:text-white transition-colors">
                        جزئیات بیشتر
                    </button>
                </div>
            </div>
        </div>
    );
}