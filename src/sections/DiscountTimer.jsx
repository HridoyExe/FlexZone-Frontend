import { useEffect, useState } from "react";

const DiscountTimer = () => {
    // Set target date 25 days from now
    const targetDate = new Date().getTime() + 1000 * 60 * 60 * 24 * 25;

    const getTimeRemaining = () => {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference <= 0) {
            return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }

        return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / (1000 * 60)) % 60),
            seconds: Math.floor((difference / 1000) % 60),
        };
    };

    const [timeLeft, setTimeLeft] = useState(getTimeRemaining());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(getTimeRemaining());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const timeUnits = [
        { label: "Days", value: timeLeft.days },
        { label: "Hours", value: timeLeft.hours },
        { label: "Minutes", value: timeLeft.minutes },
        { label: "Seconds", value: timeLeft.seconds },
    ];

    return (
        <div className="flex flex-wrap justify-center md:justify-start gap-4 my-8">
            {timeUnits.map((unit, index) => (
                <div key={index} className="flex flex-col items-center">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300">
                        <span className="text-3xl md:text-4xl font-bold font-heading text-primary drop-shadow-md">
                            {String(unit.value).padStart(2, "0")}
                        </span>
                    </div>
                    <span className="text-xs md:text-sm uppercase tracking-widest mt-2 text-gray-300 font-semibold">
                        {unit.label}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default DiscountTimer;
