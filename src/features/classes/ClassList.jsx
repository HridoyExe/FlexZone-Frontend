import React from "react";
import ClassCard from "./ClassCard";

const ClassList = ({ classes, onShowReviews, onBook }) => {

    const formatSchedule = (isoString) => {
        if (!isoString) return "Flexible Schedule";
        const date = new Date(isoString);
        return date.toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit', hour12: true });
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classes.map((cls) => (
                <ClassCard
                    key={cls.id}
                    cls={cls}
                    formatSchedule={formatSchedule}
                    onShowReviews={onShowReviews}
                    onBook={onBook}
                />
            ))}
        </div>
    );
};

export default ClassList;
